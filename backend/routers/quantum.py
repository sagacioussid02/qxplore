"""Quantum circuit and gates endpoints."""
import logging
from fastapi import APIRouter, Depends, HTTPException
from ..quantum.coin import run_coin_flip
from ..quantum.roulette import run_roulette
from ..quantum.ttt_collapse import collapse_cycle
from ..quantum.circuit_builder import build_and_run
from ..quantum.gates import ToffoliGate
from ..models.quantum_state import CoinQuantumResult, RouletteQuantumResult, TTTCollapseResult
from ..models.game_state import EntangledMove
from ..core.supabase_auth import get_optional_user, deduct_credit
from pydantic import BaseModel
from typing import Optional
import numpy as np

log = logging.getLogger(__name__)
router = APIRouter(prefix="/quantum", tags=["quantum"])

COIN_COST = 25

@router.post("/coin", response_model=CoinQuantumResult)
async def quantum_coin(user: dict | None = Depends(get_optional_user)):
    if user:
        log.info("quantum_coin: deducting %d credits from user %s", COIN_COST, user["sub"])
        await deduct_credit(user["sub"], amount=COIN_COST)
    return run_coin_flip()


class RouletteRequest(BaseModel):
    n_qubits: int = 6


@router.post("/roulette", response_model=RouletteQuantumResult)
async def quantum_roulette(req: RouletteRequest = RouletteRequest()):
    return run_roulette(req.n_qubits)


class CollapseRequest(BaseModel):
    cycle_cells: list[int]
    moves: list[EntangledMove]


@router.post("/ttt-collapse", response_model=TTTCollapseResult)
async def quantum_ttt_collapse(req: CollapseRequest):
    return collapse_cycle(req.cycle_cells, req.moves)


class GateInstruction(BaseModel):
    type: str
    qubit: int
    step: int
    target: Optional[int] = None
    theta: Optional[float] = None


class CircuitRequest(BaseModel):
    num_qubits: int = 2
    gates: list[GateInstruction] = []


@router.post("/circuit")
async def run_circuit(req: CircuitRequest):
    if not (1 <= req.num_qubits <= 4):
        raise HTTPException(400, "num_qubits must be 1–4")
    for g in req.gates:
        if g.type.upper() in ["RX", "RY", "RZ"] and g.theta is None:
            raise HTTPException(400, f"Gate {g.type} requires a theta parameter")
    gates_dicts = [g.model_dump() for g in req.gates]
    return build_and_run(req.num_qubits, gates_dicts)


class ComplexNumber(BaseModel):
    """Represents a complex number as separate real and imaginary parts.
    
    JSON-serializable representation of complex values for use in quantum gate matrices.
    """
    real: float
    imag: float


class GateRequest(BaseModel):
    """Request to retrieve a quantum gate unitary matrix."""
    gate: str
    targets: Optional[list[int]] = None


class GateResponse(BaseModel):
    """Response containing the quantum gate unitary matrix.
    
    Complex matrix elements are represented as ComplexNumber objects with separate
    real and imaginary parts for JSON serialization.
    """
    gate_name: str
    matrix: list[list[ComplexNumber]]
    shape: list[int]
    dtype: str


@router.post("/gates", response_model=GateResponse)
async def get_gate(req: GateRequest):
    """Retrieve the unitary matrix for a quantum gate.

    Accepts gate name and optional target qubits.
    Returns the unitary matrix as a list of lists of ComplexNumber objects.

    Example:
        POST /quantum/gates
        {"gate": "toffoli", "targets": [0, 1, 2]}
    """
    gate_name = req.gate.lower()

    # Map gate names to constructors
    gate_constructors = {
        "toffoli": ToffoliGate,
    }

    if gate_name not in gate_constructors:
        raise HTTPException(
            status_code=400,
            detail=f"Unknown gate type: {gate_name}. Supported gates: {list(gate_constructors.keys())}"
        )

    # Validate targets if provided
    if req.targets is not None:
        if not isinstance(req.targets, list):
            raise HTTPException(status_code=400, detail="targets must be a list of integers")
        for target in req.targets:
            if not isinstance(target, int) or target < 0:
                raise HTTPException(status_code=400, detail="All targets must be non-negative integers")

    try:
        # Get the gate constructor and build the unitary matrix
        gate_constructor = gate_constructors[gate_name]
        matrix = gate_constructor()

        # Convert numpy array to list of lists of ComplexNumber objects
        # This handles both real and complex matrix elements uniformly
        matrix_list = []
        for row in matrix:
            complex_row = []
            for element in row:
                # Handle both real and complex numpy types
                if isinstance(element, (complex, np.complexfloating)):
                    complex_row.append(ComplexNumber(real=float(element.real), imag=float(element.imag)))
                else:
                    complex_row.append(ComplexNumber(real=float(element), imag=0.0))
            matrix_list.append(complex_row)

        return GateResponse(
            gate_name=gate_name,
            matrix=matrix_list,
            shape=list(matrix.shape),
            dtype=str(matrix.dtype)
        )
    except KeyError as ke:
        log.error(f"Gate {gate_name} not found in constructors: {ke}")
        raise HTTPException(
            status_code=400,
            detail=f"Unknown gate type: {gate_name}"
        )
    except (TypeError, ValueError) as ve:
        log.error(f"Invalid request for gate {gate_name}: {ve}")
        raise HTTPException(
            status_code=400,
            detail=f"Invalid request: {str(ve)}"
        )
    except Exception as e:
        log.error(f"Unexpected error retrieving gate {gate_name}: {type(e).__name__}: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error retrieving gate: {type(e).__name__}"
        )

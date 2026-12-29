"""Quantum gate definitions and unitary matrices. Supports single-qubit, multi-qubit, and rotation gates."""

import math
import numpy as np


def RxGate(theta: float) -> np.ndarray:
    """Single-qubit rotation around X-axis by angle theta."""
    cos_half = math.cos(theta / 2)
    sin_half = math.sin(theta / 2)
    return np.array([
        [cos_half, -1j * sin_half],
        [-1j * sin_half, cos_half]
    ], dtype=complex)


def RyGate(theta: float) -> np.ndarray:
    """Single-qubit rotation around Y-axis by angle theta."""
    cos_half = math.cos(theta / 2)
    sin_half = math.sin(theta / 2)
    return np.array([
        [cos_half, -sin_half],
        [sin_half, cos_half]
    ], dtype=complex)


def RzGate(theta: float) -> np.ndarray:
    """Single-qubit rotation around Z-axis by angle theta."""
    return np.array([
        [math.e ** (-0.5j * theta), 0],
        [0, math.e ** (0.5j * theta)]
    ], dtype=complex)


def ToffoliGate() -> np.ndarray:
    """Three-qubit Toffoli gate (controlled-controlled-NOT, CCX).
    
    Flips the target qubit (qubit 2) if both control qubits (qubits 0 and 1) are |1⟩.
    Identity matrix except it swaps |110⟩ ↔ |111⟩.
    Unitary matrix in computational basis |000⟩ through |111⟩.
    """
    return np.array([
        [1, 0, 0, 0, 0, 0, 0, 0],
        [0, 1, 0, 0, 0, 0, 0, 0],
        [0, 0, 1, 0, 0, 0, 0, 0],
        [0, 0, 0, 1, 0, 0, 0, 0],
        [0, 0, 0, 0, 1, 0, 0, 0],
        [0, 0, 0, 0, 0, 1, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 1],
        [0, 0, 0, 0, 0, 0, 1, 0]
    ], dtype=complex)

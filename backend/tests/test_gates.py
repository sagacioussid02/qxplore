"""Unit tests for quantum gates and rotation operations."""
import pytest
import numpy as np
from backend.quantum.gates import RxGate, RyGate, RzGate, ToffoliGate

def test_rx_gate():
    matrix = RxGate(np.pi)
    assert matrix.shape == (2, 2)
    assert isinstance(matrix, np.ndarray)

def test_ry_gate():
    matrix = RyGate(np.pi / 2)
    assert matrix.shape == (2, 2)
    assert isinstance(matrix, np.ndarray)

def test_rz_gate():
    matrix = RzGate(np.pi / 4)
    assert matrix.shape == (2, 2)
    assert isinstance(matrix, np.ndarray)

def test_toffoli_gate_shape():
    """Test that ToffoliGate returns an 8x8 matrix for a 3-qubit gate."""
    matrix = ToffoliGate()
    assert matrix.shape == (8, 8)
    assert isinstance(matrix, np.ndarray)
    assert matrix.dtype == complex

def test_toffoli_flip_110_to_111():
    """Test that Toffoli gate flips |110⟩ to |111⟩.

    The computational basis ordering is |000⟩=0, |001⟩=1, ..., |110⟩=6, |111⟩=7.
    State |110⟩ corresponds to index 6.
    State |111⟩ corresponds to index 7.
    Toffoli with control qubits 0,1 and target qubit 2 flips the target only if
    both controls are |1⟩. For |110⟩, controls are |11⟩, so target flips from 0 to 1,
    giving |111⟩.
    """
    matrix = ToffoliGate()
    # Create state vector |110⟩
    state = np.zeros(8, dtype=complex)
    state[6] = 1.0  # |110⟩ is basis state at index 6

    # Apply Toffoli gate
    result_state = matrix @ state

    # Expected result: |111⟩ at index 7
    expected = np.zeros(8, dtype=complex)
    expected[7] = 1.0

    # Verify result matches expected
    np.testing.assert_array_almost_equal(result_state, expected)

def test_toffoli_identity_on_110_control():
    """Test that Toffoli gate leaves target unchanged when at least one control is |0⟩.

    For state |010⟩, control qubits are |01⟩, so target should not flip.
    State |010⟩ corresponds to index 2.
    """
    matrix = ToffoliGate()
    # Create state vector |010⟩
    state = np.zeros(8, dtype=complex)
    state[2] = 1.0

    # Apply Toffoli gate
    result_state = matrix @ state

    # Expected result: state remains |010⟩ since not both controls are |1⟩
    expected = np.zeros(8, dtype=complex)
    expected[2] = 1.0

    # Verify result matches expected
    np.testing.assert_array_almost_equal(result_state, expected)

def test_gates_endpoint_toffoli():
    """Integration test: verify the /quantum/gates endpoint returns correct Toffoli matrix.

    This test validates that:
    1. The endpoint accepts {"gate": "toffoli", "targets": [0, 1, 2]}
    2. It returns a GateResponse with the correct matrix, shape, and dtype
    3. Complex matrix elements are properly serialized as ComplexNumber objects
    4. The returned matrix deserializes back to the expected 8×8 unitary matrix
    """
    from backend.routers.quantum import get_gate, GateRequest, ComplexNumber
    import asyncio

    # Create a request for the Toffoli gate
    req = GateRequest(gate="toffoli", targets=[0, 1, 2])

    # Call the endpoint
    response = asyncio.run(get_gate(req))

    # Verify response structure
    assert response.gate_name == "toffoli"
    assert response.shape == [8, 8]
    assert response.dtype == "complex128"

    # Verify matrix is returned as list of lists of ComplexNumber objects
    assert isinstance(response.matrix, list)
    assert len(response.matrix) == 8
    assert all(len(row) == 8 for row in response.matrix)
    assert all(isinstance(element, ComplexNumber) for row in response.matrix for element in row)

    # Convert ComplexNumber objects back to numpy complex array for comparison
    matrix_array = np.array(
        [[complex(element.real, element.imag) for element in row] for row in response.matrix],
        dtype=complex
    )
    expected_matrix = ToffoliGate()
    np.testing.assert_array_almost_equal(matrix_array, expected_matrix)

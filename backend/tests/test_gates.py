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
    """Test that Toffoli gate returns correct 8x8 matrix."""
    matrix = ToffoliGate([0, 1, 2])
    assert matrix.shape == (8, 8)
    assert matrix.dtype == complex


def test_toffoli_gate_unitarity():
    """Test that Toffoli matrix is unitary (U†U = I)."""
    matrix = ToffoliGate([0, 1, 2])
    # U† × U should equal identity
    product = np.conj(matrix.T) @ matrix
    identity = np.eye(8, dtype=complex)
    assert np.allclose(product, identity), "Toffoli matrix is not unitary"


def test_toffoli_flip_110_to_111():
    """Test Toffoli behavior: |110⟩ → |111⟩ when both controls are |1⟩.
    
    State |110⟩ corresponds to basis vector index 6 (binary 110 = decimal 6).
    State |111⟩ corresponds to basis vector index 7 (binary 111 = decimal 7).
    When we apply Toffoli to |110⟩, the target (qubit 2) should flip to |1⟩.
    """
    matrix = ToffoliGate([0, 1, 2])
    
    # Create |110⟩ state vector
    state_110 = np.zeros(8, dtype=complex)
    state_110[6] = 1.0  # basis state |110⟩
    
    # Apply Toffoli
    result_state = matrix @ state_110
    
    # Expected: |111⟩ state vector
    expected_111 = np.zeros(8, dtype=complex)
    expected_111[7] = 1.0  # basis state |111⟩
    
    assert np.allclose(result_state, expected_111), f"Expected |111⟩ but got state with amplitudes {result_state}"


def test_toffoli_identity_on_other_states():
    """Test that Toffoli acts as identity on states where controls are not both |1⟩."""
    matrix = ToffoliGate([0, 1, 2])
    
    # Test |000⟩, |001⟩, |010⟩, |011⟩, |100⟩, |101⟩
    # These should all be unchanged by Toffoli
    for idx in [0, 1, 2, 3, 4, 5]:
        state = np.zeros(8, dtype=complex)
        state[idx] = 1.0
        result = matrix @ state
        assert np.allclose(result, state), f"Toffoli should leave |{idx:03b}⟩ unchanged"

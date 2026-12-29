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

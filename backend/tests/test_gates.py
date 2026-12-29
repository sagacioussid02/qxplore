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


def test_toffoli_matrix_shape():
    """Verify Toffoli matrix is 8x8 (3-qubit gate) with complex dtype."""
    matrix = ToffoliGate()
    assert matrix.shape == (8, 8)
    assert matrix.dtype == complex


def test_toffoli_identity():
    """Verify Toffoli leaves |000⟩ unchanged (identity case).
    
    When both control qubits are |0⟩, the target qubit should not flip.
    State |000⟩ is represented as a vector [1, 0, 0, 0, 0, 0, 0, 0].
    After applying Toffoli, it should remain [1, 0, 0, 0, 0, 0, 0, 0].
    """
    matrix = ToffoliGate()
    # |000⟩ state vector
    state = np.array([1, 0, 0, 0, 0, 0, 0, 0], dtype=complex)
    result = matrix @ state
    expected = np.array([1, 0, 0, 0, 0, 0, 0, 0], dtype=complex)
    np.testing.assert_array_almost_equal(result, expected)


def test_toffoli_flip_110_to_111():
    """Verify Toffoli flips |110⟩ → |111⟩ when both controls are |1⟩.
    
    State |110⟩ is at index 6 in the computational basis.
    Applying Toffoli should move the amplitude to index 7 (|111⟩).
    State |110⟩ vector: [0, 0, 0, 0, 0, 0, 1, 0]
    Expected |111⟩ vector: [0, 0, 0, 0, 0, 0, 0, 1]
    """
    matrix = ToffoliGate()
    # |110⟩ state vector
    state = np.array([0, 0, 0, 0, 0, 0, 1, 0], dtype=complex)
    result = matrix @ state
    # |111⟩ state vector (target flipped)
    expected = np.array([0, 0, 0, 0, 0, 0, 0, 1], dtype=complex)
    np.testing.assert_array_almost_equal(result, expected)

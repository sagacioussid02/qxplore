"""Unit tests for quantum gates and rotation operations."""
import pytest
import numpy as np
from backend.quantum.gates import RxGate, RyGate, RzGate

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

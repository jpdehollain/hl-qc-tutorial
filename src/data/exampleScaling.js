// Example results for Chapter 5, shown when someone presses "Use example results"
// (for instance when Python can't be loaded on their network).
//
// n = number of qubits, seconds = time for one step of the evolution on the
// author's computer. Replace the numbers with your own measurements if you like;
// the matrix size and memory are worked out from n.
const MEASURED = [
  [2, 0.00005],
  [3, 0.00005],
  [4, 0.00007],
  [5, 0.00019],
  [6, 0.00120],
  [7, 0.00989],
  [8, 0.09820],
  [9, 0.95600],
  [10, 10.900],
];

export const EXAMPLE_POINTS = MEASURED.map(([n, seconds]) => ({
  n,
  seconds,
  dim: 2 ** n,
  matrixBytes: 16 * 4 ** n, // a 2^n x 2^n matrix of complex numbers, 16 bytes each
}));

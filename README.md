# Network Cable Optimization Using Minimum Spanning Tree

This project solves a network cable optimization problem using Kruskal's algorithm.
The goal is to connect all nodes in a graph with the minimum possible total cable cost.

## Problem Summary

Given:

- A set of vertices (network points)
- A list of weighted edges (possible cable connections with costs)

Find:

- A Minimum Spanning Tree (MST), which connects all vertices
- The minimum total connection cost

## Algorithm Used

The implementation uses:

- Kruskal's algorithm to greedily select the lowest-cost edges
- Disjoint Set Union (Union-Find) with:
  - Path compression
  - Union by rank

This ensures cycle-free connections while building the MST efficiently.

## Project Structure

- index.js: Contains the Kruskal MST implementation and sample input
- package.json: Node.js project metadata and scripts

## How to Run

1. Install dependencies (none are required for this project, but this initializes node modules if needed later):

  npm install

1. Run the program:

  npm start

## Sample Input

- Vertices: 4
- Edges:
  - (0, 1, 10)
  - (0, 2, 6)
  - (0, 3, 5)
  - (1, 3, 15)
  - (2, 3, 4)

## Expected Output

Selected Edges: [ { u: 2, v: 3, weight: 4 }, { u: 0, v: 3, weight: 5 }, { u: 0, v: 1, weight: 10 } ]
Total Cost: 19

Note: The exact edge order in the output array can vary depending on sorting and processing order, but the total minimum cost should remain the same for equivalent MST solutions.

## Author

Dennis Mbithi

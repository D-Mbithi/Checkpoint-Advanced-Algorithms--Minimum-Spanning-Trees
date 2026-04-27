class DisjointSet {
  constructor(n) {
    this.parent = Array(n)
      .fill(0)
      .map((_, i) => i);
    this.rank = Array(n).fill(0);
  }

  find(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.find(this.parent[x]); // Path compression
    }
    return this.parent[x];
  }

  union(x, y) {
    let rootX = this.find(x);
    let rootY = this.find(y);

    if (rootX === rootY) return false;

    // Union by rank
    if (this.rank[rootX] > this.rank[rootY]) {
      this.parent[rootY] = rootX;
    } else if (this.rank[rootX] < this.rank[rootY]) {
      this.parent[rootX] = rootY;
    } else {
      this.parent[rootY] = rootX;
      this.rank[rootX]++;
    }

    return true;
  }
}

function kruskalMST(vertices, edges) {
  // Sort edges by weight
  edges.sort((a, b) => a.weight - b.weight);

  // Initialize Disjoint Set
  const ds = new DisjointSet(vertices);

  // Kruskal's algorithm
  const mst = [];

  // Total cost of the MST
  let totalCost = 0;


  for (let edge of edges) {
    const { u, v, weight } = edge;

    if (ds.union(u, v)) {
      mst.push(edge);
      totalCost += weight;
    }

    // Stop if we have enough edges for the MST
    if (mst.length === vertices - 1){
      break;
    }
  }

  return { mst, totalCost };
}

const vertices = 4;

const edges = [
  { u: 0, v: 1, weight: 12 },
  { u: 0, v: 2, weight: 8 },
  { u: 0, v: 3, weight: 7 },
  { u: 1, v: 3, weight: 16 },
  { u: 1, v: 2, weight: 10 },
  { u: 2, v: 3, weight: 9 },
  { u: 2, v: 3, weight: 9 },
];

const result = kruskalMST(vertices, edges);

console.log("Selected Edges:", result.mst);
console.log("Total Cost:", result.totalCost);
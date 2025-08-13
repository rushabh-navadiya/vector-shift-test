from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Node(BaseModel):
    id: str

    class Config:
        extra = "ignore"

class Edge(BaseModel):
    source: str
    target: str

    class Config:
        extra = "ignore"

class Pipeline(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: Pipeline):
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)

    # Build adjacency and in-degree
    node_ids = {n.id for n in pipeline.nodes}
    adjacency = {n.id: [] for n in pipeline.nodes}
    in_degree = {n.id: 0 for n in pipeline.nodes}

    for e in pipeline.edges:
        if e.source in node_ids and e.target in node_ids:
            adjacency[e.source].append(e.target)
            in_degree[e.target] += 1

    # Kahn's algorithm for DAG detection
    queue = [nid for nid, deg in in_degree.items() if deg == 0]
    visited = 0

    while queue:
        current = queue.pop(0)
        visited += 1
        for nei in adjacency.get(current, []):
            in_degree[nei] -= 1
            if in_degree[nei] == 0:
                queue.append(nei)

    is_dag = visited == len(node_ids)

    return {"num_nodes": num_nodes, "num_edges": num_edges, "is_dag": is_dag}

import { Network } from "lucide-react";
import { useCallback, useState } from "react";
import { pipelinesApi } from "services/pipelinesApi";
import { useStore } from "store/pipeline";
import toast from "react-hot-toast";

const validatePipeline = (nodes, edges) => {
  const errors = [];

  if (nodes.length === 0) {
    errors.push("Add at least one node.");
  }
  if (edges.length === 0) {
    errors.push("Connect nodes with at least one edge.");
  }

  const nodeIds = new Set(nodes.map((n) => n.id));
  const invalidEdges = edges.filter(
    (e) => !nodeIds.has(e.source) || !nodeIds.has(e.target)
  );
  if (invalidEdges.length > 0) {
    errors.push("Some edges reference missing nodes. Please reconnect.");
  }

  const types = new Set(nodes.map((n) => n.type));
  if (!types.has("customInput")) {
    errors.push("Add at least one Input node.");
  }
  if (!types.has("customOutput")) {
    errors.push("Add at least one Output node.");
  }

  const connected = new Set();
  edges.forEach((e) => {
    connected.add(e.source);
    connected.add(e.target);
  });
  const isolatedCount = nodes.reduce(
    (acc, n) => (connected.has(n.id) ? acc : acc + 1),
    0
  );
  if (isolatedCount > 0) {
    errors.push("Some nodes are not connected. Connect or remove them.");
  }

  const inDegree = new Map(nodes.map((n) => [n.id, 0]));
  const adj = new Map(nodes.map((n) => [n.id, []]));
  edges.forEach((e) => {
    if (nodeIds.has(e.source) && nodeIds.has(e.target)) {
      inDegree.set(e.target, (inDegree.get(e.target) || 0) + 1);
      adj.get(e.source).push(e.target);
    }
  });
  const q = [];
  inDegree.forEach((deg, id) => {
    if (deg === 0) q.push(id);
  });
  let visited = 0;
  while (q.length) {
    const cur = q.shift();
    visited += 1;
    const neighbors = adj.get(cur) || [];
    neighbors.forEach((nid) => {
      const nd = (inDegree.get(nid) || 0) - 1;
      inDegree.set(nid, nd);
      if (nd === 0) q.push(nid);
    });
  }
  if (visited < nodes.length) {
    errors.push("Graph contains a cycle. Remove cyclic connections.");
  }

  if (errors.length > 0) {
    errors
      .slice(0, 3)
      .forEach((msg) => toast.error(msg, { position: "bottom-right" }));
    return false;
  }

  return true;
};

export const SubmitButton = () => {
  const [isLoading, setIsLoading] = useState(false);
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);

  const onSubmit = useCallback(async () => {
    try {
      if (!validatePipeline(nodes, edges)) {
        return;
      }
      setIsLoading(true);
      const data = await pipelinesApi.parse({ nodes, edges });
      toast.success(
        `Nodes: ${data.num_nodes} | Edges: ${data.num_edges} | DAG: ${
          data.is_dag ? "Yes" : "No"
        }`,
        { position: "bottom-right" }
      );
    } catch (err) {
      toast.error("Failed to submit pipeline", {
        position: "bottom-right",
      });
    } finally {
      setIsLoading(false);
    }
  }, [nodes, edges]);

  return (
    <button
      onClick={onSubmit}
      type="button"
      style={{
        background: "linear-gradient(90deg, #2563EB, #7C3AED)",
        color: "#fff",
        border: "none",
        padding: "10px 16px",
        borderRadius: 8,
        cursor: "pointer",
        fontWeight: 600,
        display: "flex",
        alignItems: "center",
        gap: 8,
      }}
      disabled={isLoading}
    >
      <Network size={16} />
      <span>{isLoading ? "Submitting..." : "Submit"}</span>
    </button>
  );
};

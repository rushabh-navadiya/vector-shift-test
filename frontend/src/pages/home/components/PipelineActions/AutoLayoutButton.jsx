import { LayoutGrid } from "lucide-react";
import { useCallback } from "react";
import { useStore } from "store/pipeline";

export const AutoLayoutButton = () => {
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);
  const setNodes = useStore((s) => s.setNodes);

  const onAutoLayout = useCallback(() => {
    const nodeMap = new Map(nodes.map((n) => [n.id, n]));
    const inDegree = new Map(nodes.map((n) => [n.id, 0]));
    const adj = new Map(nodes.map((n) => [n.id, []]));
    edges.forEach((e) => {
      if (nodeMap.has(e.source) && nodeMap.has(e.target)) {
        inDegree.set(e.target, (inDegree.get(e.target) || 0) + 1);
        adj.get(e.source).push(e.target);
      }
    });
    const queue = [];
    inDegree.forEach((deg, id) => {
      if (deg === 0) queue.push(id);
    });
    const levels = new Map();
    queue.forEach((id) => levels.set(id, 0));
    while (queue.length) {
      const cur = queue.shift();
      const lvl = levels.get(cur) || 0;
      const neighbors = adj.get(cur) || [];
      neighbors.forEach((nid) => {
        const next = Math.max(lvl + 1, levels.get(nid) || 0);
        levels.set(nid, next);
        inDegree.set(nid, (inDegree.get(nid) || 0) - 1);
        if (inDegree.get(nid) === 0) queue.push(nid);
      });
    }

    const layerToNodes = new Map();
    nodes.forEach((n) => {
      const l = levels.get(n.id) ?? 0;
      if (!layerToNodes.has(l)) layerToNodes.set(l, []);
      layerToNodes.get(l).push(n);
    });

    const baseX = 80;
    const baseY = 80;
    const layerGapX = 360;
    const colGapX = 220;
    const verticalGap = 24;
    const maxColumnHeight = Math.max(
      600,
      typeof window !== "undefined" ? window.innerHeight - 220 : 700
    );

    const newPositions = new Map();

    layerToNodes.forEach((layerNodes, layer) => {
      const sorted = [...layerNodes].sort(
        (a, b) => (b.height || 140) - (a.height || 140)
      );
      const columns = [];

      sorted.forEach((n) => {
        const h = (n.height || 140) + verticalGap;
        let placed = false;
        for (let c = 0; c < columns.length; c++) {
          if (columns[c].height + h <= maxColumnHeight) {
            const y = columns[c].height;
            columns[c].height += h;
            columns[c].items.push({ id: n.id, y });
            placed = true;
            break;
          }
        }
        if (!placed) {
          columns.push({ height: h, items: [{ id: n.id, y: 0 }] });
        }
      });

      columns.forEach((col, colIndex) => {
        const x = baseX + layer * layerGapX + colIndex * colGapX;
        col.items.forEach((item) => {
          newPositions.set(item.id, { x, y: baseY + item.y });
        });
      });
    });

    const newNodes = nodes.map((n) => {
      const pos = newPositions.get(n.id) || {
        x: n.position?.x || baseX,
        y: n.position?.y || baseY,
      };
      const jitter = ((idx) => ({
        x: pos.x + (idx % 2 === 0 ? 0 : 6),
        y: pos.y,
      }))(n.id.length);
      return { ...n, position: jitter };
    });

    setNodes(newNodes);
  }, [nodes, edges, setNodes]);

  return (
    <button
      onClick={onAutoLayout}
      type="button"
      style={{
        background: "linear-gradient(90deg, #10B981, #06B6D4)",
        color: "#0b1220",
        border: "none",
        padding: "10px 16px",
        borderRadius: 8,
        cursor: "pointer",
        fontWeight: 700,
        display: "flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      <LayoutGrid size={16} />
      <span>Auto Layout</span>
    </button>
  );
};

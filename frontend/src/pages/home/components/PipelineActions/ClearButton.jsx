import { Eraser } from "lucide-react";
import { useCallback } from "react";
import { useStore } from "store/pipeline";

export const ClearButton = () => {
  const setNodes = useStore((s) => s.setNodes);
  const setEdges = useStore((s) => s.setEdges);

  const onClear = useCallback(() => {
    setNodes([]);
    setEdges([]);
  }, [setNodes, setEdges]);

  return (
    <button
      onClick={onClear}
      type="button"
      style={{
        background: "#1F2937",
        color: "#E5E7EB",
        border: "1px solid #374151",
        padding: "10px 16px",
        borderRadius: 8,
        cursor: "pointer",
        fontWeight: 600,
        display: "flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      <Eraser size={16} />
      <span>Clear</span>
    </button>
  );
};

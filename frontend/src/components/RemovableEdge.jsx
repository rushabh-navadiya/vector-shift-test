import { BaseEdge, getBezierPath } from "reactflow";
import { useStore } from "store/pipeline";

export const RemovableEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style,
  markerEnd,
  selected,
}) => {
  const removeEdge = useStore((s) => s.removeEdge);
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
  });

  return (
    <>
      <BaseEdge id={id} path={edgePath} style={style} markerEnd={markerEnd} />
      <foreignObject
        width={40}
        height={24}
        x={labelX - 20}
        y={labelY - 12}
        requiredExtensions="http://www.w3.org/1999/xhtml"
      >
        <div
          style={{
            width: 40,
            height: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <button
            onClick={() => removeEdge(id)}
            title="Remove connection"
            style={{
              background: selected ? "#DC2626" : "#1F2937",
              color: "#FEE2E2",
              border: "1px solid #DC2626",
              width: 24,
              height: 24,
              borderRadius: 12,
              cursor: "pointer",
              display: "none",
              boxSizing: "border-box",
              padding: 0,
              lineHeight: "24px",
              textAlign: "center",
              alignItems: "center",
              justifyContent: "center",
            }}
            className="edge-remove-btn"
          >
            ×
          </button>
        </div>
      </foreignObject>
    </>
  );
};

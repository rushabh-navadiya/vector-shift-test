import { Handle, Position } from "reactflow";

export const BaseNode = ({
  id,
  title,
  children,
  leftHandles = [],
  rightHandles = [],
  style = {},
  onRemove,
}) => {
  const containerStyle = {
    width: 240,
    minHeight: 100,
    border: "1px solid #1C2536",
    borderRadius: 8,
    backgroundColor: "#0F172A",
    color: "#E5E7EB",
    boxShadow: "0 6px 16px rgba(0,0,0,0.25)",
    overflow: "visible",
    position: "relative",
    ...style,
  };

  const headerStyle = {
    background: "linear-gradient(90deg, #1C2536, #263247)",
    padding: "8px 12px",
    fontWeight: 600,
    fontSize: 14,
    borderBottom: "1px solid #263247",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  };

  const bodyStyle = {
    padding: 12,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  };

  const toPosition = (pos) => {
    if (pos === "left") return Position.Left;
    if (pos === "right") return Position.Right;
    if (pos === "top") return Position.Top;
    if (pos === "bottom") return Position.Bottom;
    return Position.Left;
  };

  return (
    <div style={containerStyle}>
      {leftHandles.map((h, idx) => (
        <Handle
          key={`l-${idx}-${h.id}`}
          type={h.type}
          position={toPosition("left")}
          id={typeof h.id === "function" ? h.id(id) : h.id}
          style={{ top: h.top, ...h.style }}
        />
      ))}

      {rightHandles.map((h, idx) => (
        <Handle
          key={`r-${idx}-${h.id}`}
          type={h.type}
          position={toPosition("right")}
          id={typeof h.id === "function" ? h.id(id) : h.id}
          style={{ top: h.top, ...h.style }}
        />
      ))}

      <div style={headerStyle}>
        <div>{title}</div>
        {onRemove ? (
          <button
            onClick={onRemove}
            title="Remove node"
            style={{
              background: "transparent",
              color: "#FCA5A5",
              border: "1px solid #FCA5A5",
              width: 22,
              height: 22,
              lineHeight: "20px",
              borderRadius: 6,
              fontWeight: 700,
              cursor: "pointer",
              padding: 0,
            }}
          >
            ×
          </button>
        ) : null}
      </div>
      <div style={bodyStyle}>{children}</div>
    </div>
  );
};

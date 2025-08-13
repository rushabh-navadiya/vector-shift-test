import { DraggableNode } from "./DraggableNode";

export const ToolBarButton = ({
  Icon,
  label,
  onClick,
  count,
  iconSize,
  type,
}) => {
  return (
    <div style={{ position: "relative" }}>
      <DraggableNode
        type={type}
        label={
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Icon size={iconSize} />
            <span>{label}</span>
          </div>
        }
        onClick={onClick}
      />
      {count > 0 && (
        <span
          style={{
            position: "absolute",
            top: -2,
            right: -4,
            background: "#EF4444",
            color: "#fff",
            fontSize: 10,
            padding: "2px 6px",
            borderRadius: 999,
          }}
        >
          {count}
        </span>
      )}
    </div>
  );
};

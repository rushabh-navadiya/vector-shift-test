export const DraggableNode = ({ type, label, onClick }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className={type}
      onClick={() => onClick && onClick(type)}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      style={{
        cursor: "grab",
        minWidth: "100px",
        height: "40px",
        display: "flex",
        alignItems: "center",
        borderRadius: "9999px",
        background: "linear-gradient(90deg, #1F2937, #111827)",
        border: "1px solid #374151",
        justifyContent: "center",
        gap: "8px",
        padding: "0 12px",
        color: "#E5E7EB",
        boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
      }}
      draggable
    >
      <span style={{ color: "#fff", fontSize: 12, fontWeight: 600 }}>
        {label}
      </span>
    </div>
  );
};

import { ToolBarButton } from "components/ToolBarButton";
import { useStore } from "store/pipeline";
import { DEFAULT_TOOL_ICON_SIZE, TOOLBAR_ITEMS } from "pages/home/constants";

export const PipelineToolbar = () => {
  const addNode = useStore((s) => s.addNode);
  const getNodeID = useStore((s) => s.getNodeID);
  const nodes = useStore((s) => s.nodes);

  const typeCount = nodes.reduce((acc, n) => {
    acc[n.type] = (acc[n.type] || 0) + 1;
    return acc;
  }, {});

  const handleClickAdd = (type) => {
    const nodeID = getNodeID(type);
    addNode({
      id: nodeID,
      type,
      position: { x: 100, y: 100 },
      data: { id: nodeID, nodeType: type },
    });
  };

  return (
    <div
      style={{
        padding: "10px 12px",
        background: "#0B1220",
        borderBottom: "1px solid #1F2937",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {TOOLBAR_ITEMS.map((tool) => (
            <ToolBarButton
              key={tool.type}
              iconSize={DEFAULT_TOOL_ICON_SIZE}
              count={typeCount[tool.type] || 0}
              onClick={handleClickAdd}
              {...tool}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

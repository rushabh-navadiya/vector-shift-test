import { useState } from "react";
import { BaseNode } from "./BaseNode";
import { useStore } from "store/pipeline";

export const DelayNode = ({ id }) => {
  const [ms, setMs] = useState(1000);
  const removeNode = useStore((s) => s.removeNode);
  const leftHandles = [{ type: "target", id: `${id}-input`, top: "50%" }];
  const rightHandles = [{ type: "source", id: `${id}-output`, top: "50%" }];

  return (
    <BaseNode
      id={id}
      title="Delay"
      leftHandles={leftHandles}
      rightHandles={rightHandles}
      onRemove={() => removeNode(id)}
    >
      <label
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          fontSize: 12,
        }}
      >
        <span>Milliseconds</span>
        <input
          type="number"
          min={0}
          value={ms}
          onChange={(e) => setMs(parseInt(e.target.value || "0", 10))}
          style={{
            background: "#111827",
            color: "#E5E7EB",
            border: "1px solid #374151",
            borderRadius: 6,
            padding: "6px 8px",
          }}
        />
      </label>
    </BaseNode>
  );
};

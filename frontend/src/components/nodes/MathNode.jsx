import { useState } from "react";
import { BaseNode } from "./BaseNode";
import { useStore } from "store/pipeline";

export const MathNode = ({ id }) => {
  const [op, setOp] = useState("+");
  const removeNode = useStore((s) => s.removeNode);

  const leftHandles = [
    { type: "target", id: `${id}-a`, top: "35%" },
    { type: "target", id: `${id}-b`, top: "65%" },
  ];
  const rightHandles = [{ type: "source", id: `${id}-result`, top: "50%" }];

  return (
    <BaseNode
      id={id}
      title="Math"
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
        <span>Operation</span>
        <select
          value={op}
          onChange={(e) => setOp(e.target.value)}
          style={{
            background: "#111827",
            color: "#E5E7EB",
            border: "1px solid #374151",
            borderRadius: 6,
            padding: "6px 8px",
          }}
        >
          <option value="+">Add</option>
          <option value="-">Subtract</option>
          <option value="*">Multiply</option>
          <option value="/">Divide</option>
          <option value="%">Modulo</option>
        </select>
      </label>
    </BaseNode>
  );
};

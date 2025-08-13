import { useState } from "react";
import { BaseNode } from "./BaseNode";
import { useStore } from "store/pipeline";

export const ConditionalNode = ({ id }) => {
  const [operator, setOperator] = useState("==");
  const [value, setValue] = useState("true");
  const removeNode = useStore((s) => s.removeNode);

  const leftHandles = [
    { type: "target", id: `${id}-cond`, top: "30%" },
    { type: "target", id: `${id}-input`, top: "60%" },
  ];
  const rightHandles = [{ type: "source", id: `${id}-output`, top: "50%" }];

  return (
    <BaseNode
      id={id}
      title="Conditional"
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
        <span>Operator</span>
        <select
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
          style={{
            background: "#111827",
            color: "#E5E7EB",
            border: "1px solid #374151",
            borderRadius: 6,
            padding: "6px 8px",
          }}
        >
          <option>==</option>
          <option>!=</option>
          <option>{">"}</option>
          <option>{">="}</option>
          <option>{"<"}</option>
          <option>{"<="}</option>
        </select>
      </label>
      <label
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          fontSize: 12,
        }}
      >
        <span>Value</span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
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

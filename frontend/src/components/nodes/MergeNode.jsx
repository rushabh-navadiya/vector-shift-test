import { useState } from "react";
import { BaseNode } from "./BaseNode";
import { useStore } from "store/pipeline";

export const MergeNode = ({ id }) => {
  const [strategy, setStrategy] = useState("concat");
  const removeNode = useStore((s) => s.removeNode);

  const leftHandles = [
    { type: "target", id: `${id}-in1`, top: "35%" },
    { type: "target", id: `${id}-in2`, top: "65%" },
  ];
  const rightHandles = [{ type: "source", id: `${id}-merged`, top: "50%" }];

  return (
    <BaseNode
      id={id}
      title="Merge"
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
        <span>Strategy</span>
        <select
          value={strategy}
          onChange={(e) => setStrategy(e.target.value)}
          style={{
            background: "#111827",
            color: "#E5E7EB",
            border: "1px solid #374151",
            borderRadius: 6,
            padding: "6px 8px",
          }}
        >
          <option value="concat">Concat</option>
          <option value="first">First Non-Empty</option>
          <option value="latest">Latest</option>
        </select>
      </label>
    </BaseNode>
  );
};

import { useState } from "react";
import { BaseNode } from "./BaseNode";
import { useStore } from "store/pipeline";

export const LLMNode = ({ id }) => {
  const [model, setModel] = useState("gpt-4");
  const [temperature, setTemperature] = useState(0.7);
  const removeNode = useStore((s) => s.removeNode);

  const leftHandles = [
    { type: "target", id: `${id}-system`, top: "35%" },
    { type: "target", id: `${id}-prompt`, top: "65%" },
  ];

  const rightHandles = [{ type: "source", id: `${id}-response`, top: "50%" }];

  return (
    <BaseNode
      id={id}
      title="LLM"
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
        <span>Model</span>
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          style={{
            background: "#111827",
            color: "#E5E7EB",
            border: "1px solid #374151",
            borderRadius: 6,
            padding: "6px 8px",
          }}
        >
          <option value="gpt-4">GPT-4</option>
          <option value="gpt-3.5-turbo">GPT-3.5</option>
          <option value="llama-3">LLaMA 3</option>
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
        <span>Temperature</span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.1}
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
        />
      </label>
    </BaseNode>
  );
};

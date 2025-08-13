import { useMemo, useState } from "react";
import { BaseNode } from "./BaseNode";
import { useStore } from "store/pipeline";

const VARIABLE_REGEX = /\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const removeNode = useStore((s) => s.removeNode);

  const variables = useMemo(() => {
    const found = new Set();
    let match;
    while ((match = VARIABLE_REGEX.exec(currText)) !== null) {
      found.add(match[1]);
    }
    return Array.from(found);
  }, [currText]);

  const sizing = useMemo(() => {
    const lines = currText.split("\n");
    const longest = lines.reduce((m, l) => Math.max(m, l.length), 0);
    const charWidth = 8; // px approximation
    const lineHeight = 22; // px
    const minWidth = 240;
    const maxWidth = 600;
    const baseHeader = 44;
    const horizontalPadding = 40; // add extra padding to avoid clipping
    const verticalPadding = 28;

    const computedWidth = Math.min(
      Math.max(minWidth, horizontalPadding + longest * charWidth),
      maxWidth
    );
    const computedHeight =
      baseHeader + verticalPadding + Math.max(1, lines.length) * lineHeight;

    return { width: computedWidth, minHeight: computedHeight };
  }, [currText]);

  const leftHandles = useMemo(() => {
    if (variables.length === 0) return [];
    const positions = variables.map((_, idx) => {
      const pct = 30 + idx * (40 / Math.max(1, variables.length - 1));
      return `${pct}%`;
    });
    return variables.map((v, i) => ({
      type: "target",
      id: `${id}-${v}`,
      top: positions[i],
    }));
  }, [variables, id]);

  const rightHandles = [{ type: "source", id: `${id}-output`, top: "50%" }];

  return (
    <BaseNode
      id={id}
      title="Text"
      leftHandles={leftHandles}
      rightHandles={rightHandles}
      style={sizing}
      onRemove={() => removeNode(id)}
    >
      <label
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 6,
          fontSize: 12,
        }}
      >
        <span>Text</span>
        <textarea
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          rows={Math.min(12, Math.max(3, currText.split("\n").length))}
          style={{
            resize: "none",
            width: "100%",
            boxSizing: "border-box",
            background: "#111827",
            color: "#E5E7EB",
            border: "1px solid #374151",
            borderRadius: 6,
            padding: "8px 10px",
            lineHeight: "22px",
            overflowWrap: "anywhere",
          }}
        />
      </label>
    </BaseNode>
  );
};

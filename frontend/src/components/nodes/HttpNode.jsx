import { useState, useMemo } from "react";
import { BaseNode } from "./BaseNode";
import { useStore } from "store/pipeline";

export const HttpNode = ({ id }) => {
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState("https://api.example.com");
  const [headers, setHeaders] = useState('{"Content-Type":"application/json"}');
  const [body, setBody] = useState('{"key":"value"}');
  const removeNode = useStore((s) => s.removeNode);

  const leftHandles = [{ type: "target", id: `${id}-url`, top: "50%" }];
  const rightHandles = [{ type: "source", id: `${id}-response`, top: "50%" }];

  const supportsBody = useMemo(
    () => ["POST", "PUT", "PATCH"].includes(method),
    [method]
  );

  return (
    <BaseNode
      id={id}
      title="HTTP"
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
        <span>Method</span>
        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          style={{
            background: "#111827",
            color: "#E5E7EB",
            border: "1px solid #374151",
            borderRadius: 6,
            padding: "6px 8px",
          }}
        >
          <option>GET</option>
          <option>POST</option>
          <option>PUT</option>
          <option>PATCH</option>
          <option>DELETE</option>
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
        <span>URL</span>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          style={{
            background: "#111827",
            color: "#E5E7EB",
            border: "1px solid #374151",
            borderRadius: 6,
            padding: "6px 8px",
          }}
        />
      </label>
      <label
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          fontSize: 12,
        }}
      >
        <span>Headers (JSON)</span>
        <textarea
          rows={3}
          value={headers}
          onChange={(e) => setHeaders(e.target.value)}
          style={{
            background: "#111827",
            color: "#E5E7EB",
            border: "1px solid #374151",
            borderRadius: 6,
            padding: "6px 8px",
          }}
        />
      </label>
      {supportsBody && (
        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 4,
            fontSize: 12,
          }}
        >
          <span>Body (JSON)</span>
          <textarea
            rows={4}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            style={{
              background: "#111827",
              color: "#E5E7EB",
              border: "1px solid #374151",
              borderRadius: 6,
              padding: "6px 8px",
            }}
          />
        </label>
      )}
    </BaseNode>
  );
};

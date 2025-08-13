import { Toaster } from "react-hot-toast";
import { AutoLayoutButton } from "./AutoLayoutButton";
import { ClearButton } from "./ClearButton";
import { SubmitButton } from "./SubmitButton";

export const PipelineActions = () => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 12,
        background: "#0B1220",
        borderTop: "1px solid #1F2937",
        position: "sticky",
        bottom: 0,
        zIndex: 10,
      }}
    >
      <Toaster />
      <div style={{ display: "flex", gap: 12 }}>
        <AutoLayoutButton />
        <ClearButton />
        <SubmitButton />
      </div>
    </div>
  );
};

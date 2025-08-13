import {
  Bot,
  Database,
  Download,
  FileText,
  GitMerge,
  Globe,
  Sigma,
  Split,
  Timer,
} from "lucide-react";

export const DEFAULT_TOOL_ICON_SIZE = 14;

export const TOOLBAR_ITEMS = [
  {
    Icon: Database,
    label: "Input",
    type: "customInput",
  },
  {
    Icon: Bot,
    label: "LLM",
    type: "llm",
  },
  {
    Icon: Download,
    label: "Output",
    type: "customOutput",
  },
  {
    Icon: FileText,
    label: "Text",
    type: "text",
  },
  {
    Icon: Sigma,
    label: "Math",
    type: "math",
  },
  {
    Icon: Split,
    label: "Conditional",
    type: "conditional",
  },
  {
    Icon: Timer,
    label: "Delay",
    type: "delay",
  },
  {
    Icon: GitMerge,
    label: "Merge",
    type: "merge",
  },
  {
    Icon: Globe,
    label: "HTTP",
    type: "http",
  },
];

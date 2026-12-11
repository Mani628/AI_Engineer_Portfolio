import React from "react";
import {
  Box,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Server,
  Shield,
} from "lucide-react";

export const NodeIcon = ({ name, className = "w-5 h-5" }) => {
  switch (name) {
    case "Layers":
      return <Layers className={className} />;
    case "Server":
      return <Server className={className} />;
    case "GitBranch":
      return <GitBranch className={className} />;
    case "Database":
      return <Database className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    case "Shield":
      return <Shield className={className} />;
    default:
      return <Box className={className} />;
  }
};

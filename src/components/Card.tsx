import React, { ReactNode } from "react";
import { Typography } from "./Typography";
import { useTheme } from "../context/ThemeContext";

interface CardProps {
  children: ReactNode;
  title: string;
  headingLevel?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export function Card({ children, title, headingLevel = "h3" }: CardProps) {
  const { theme } = useTheme();

  const background = theme === "light" ? "#ffffff" : "#2a2a2a";
  const color = theme === "light" ? "#000000" : "#ffffff";
  const boxShadow =
    theme === "light" ? "0 2px 6px rgba(0,0,0,0.15)" : "0 2px 6px rgba(0,0,0,0.35)";

  return (
    <div
      style={{
        background,
        color,
        borderRadius: "12px",
        boxShadow,
        padding: "1.5rem",
        margin: "1rem",
        width: "300px",
      }}
    >
      <Typography variant={headingLevel} style={{ color }}>
        {title}
      </Typography>
      <div style={{ marginTop: "1rem" }}>{children}</div>
    </div>
  );
}

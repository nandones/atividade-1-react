import React, { CSSProperties, ReactNode } from "react";

type TypographyVariant = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

interface TypographyProps {
  variant: TypographyVariant;
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
}

const defaultStyles: Record<TypographyVariant, CSSProperties> = {
  h1: { fontSize: "2.5rem", fontWeight: 700 },
  h2: { fontSize: "2rem", fontWeight: 600 },
  h3: { fontSize: "1.75rem", fontWeight: 600 },
  h4: { fontSize: "1.5rem", fontWeight: 500 },
  h5: { fontSize: "1.25rem", fontWeight: 500 },
  h6: { fontSize: "1rem", fontWeight: 500 },
};

export function Typography({ variant, children, style, className }: TypographyProps) {
  const Component = variant;
  return (
    <Component style={{ ...defaultStyles[variant], ...style }} className={className}>
      {children}
    </Component>
  );
}

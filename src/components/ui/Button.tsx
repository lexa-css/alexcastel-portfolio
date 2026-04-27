import React from "react";
import "./Button.css";

type Variant = "primary" | "ghost" | "accent";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

export const Button: React.FC<Props> = ({
  variant = "primary",
  className = "",
  ...props
}) => {
  const variantClass = `sc-button sc-button--${variant}`;

  return (
    <button
      className={`${variantClass} ${className}`}
      {...props}
    />
  );
};

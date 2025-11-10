import React from "react";
import styles from "./Button.module.css";

interface ButtonProps {
  type?: "button" | "submit" | "reset";
  label: string;
  variant?: "primary" | "secondary" | "danger";
  onClick?: () => void;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  type = "button",
  label,
  variant = "primary",
  disabled = false,
  onClick,
}) => {
  return (
    <button
      type={type}
      className={`${styles.btn} ${styles[`btn_${variant}`]}`}
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

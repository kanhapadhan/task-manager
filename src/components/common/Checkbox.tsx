import React from "react";

interface CheckboxProps {
  checked: boolean;
  label?: string;
  onChange: (checked: boolean) => void;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  label,
  onChange,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.checked);
  };
  return (
    <label
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        cursor: "pointer",
      }}
    >
      <input type="checkbox" checked={checked} onChange={handleChange} />
      {label && <span>{label}</span>}
    </label>
  );
};

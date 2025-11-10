import React from "react";

interface InputProps {
  type?: string;
  value: string;
  placeholder?: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Input: React.FC<InputProps> = ({
  type = "text",
  value,
  placeholder = "Enter text here...",
  onChange,
}) => {
  return (
    <input
      type={type}
      className="text-input"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
};

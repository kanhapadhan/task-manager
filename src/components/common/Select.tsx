import React, { useState } from "react";

interface SelectProps {
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

export const Select: React.FC<SelectProps> = ({ options, value, onChange }) => {
  const [selectedValue, setSelectedValue] = useState(value);
  function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const newValue = event.target.value;
    setSelectedValue(newValue);
    onChange(newValue);
  }

  return (
    <select value={selectedValue} onChange={handleChange}>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

import React, { useEffect, useState } from "react";
import Select from "react-select";

export type Option = {
  value: string;
  label: string;
};

export interface SelectProps {
  options: Option[];
  defaultValue?: Option;
  className?: string;
  styles?: any; 
   value?: any;
   onChange?: (option: Option | null) => void; // Add onChange prop type
}

const CommonSelect: React.FC<SelectProps> = ({
  options,
  defaultValue,
  className,
  value,
  onChange, // Add onChange prop
}) => {
  const [selectedOption, setSelectedOption] = useState<Option | undefined>(defaultValue);

  const customStyles = {
    option: (base: any, state: any) => ({
      ...base,
      color: "#6A7287",
      backgroundColor: state.isSelected ? "#ddd" : "white",
      cursor: "pointer",
      "&:hover": {
        backgroundColor: state.isFocused ? "#FF6900" : "white",
        color: state.isFocused ? "#fff" : "#6A7287",
      },
    }),
  };

  const handleChange = (option: Option | null) => {
    if (onChange) onChange(option);
    setSelectedOption(option || undefined);
  };

  useEffect(() => {
    setSelectedOption(defaultValue || undefined);
  }, [defaultValue]);

  return (
    <Select
      classNamePrefix="react-select"
      className={className}
      styles={customStyles}
      options={options}
      value={value !== undefined ? value : selectedOption}
      onChange={handleChange}
      placeholder="Select"
    />
  );
};

export default CommonSelect;

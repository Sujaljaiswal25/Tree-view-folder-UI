import React, { useState, useEffect, useRef } from "react";

const InlineInput = ({
  value,
  onSave,
  onCancel,
  placeholder = "Folder name",
}) => {
  const [inputValue, setInputValue] = useState(value || "");
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, []);

  const handleSubmit = () => {
    const trimmedValue = inputValue.trim();
    if (trimmedValue) {
      onSave(trimmedValue);
    } else {
      onCancel();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSubmit();
    } else if (e.key === "Escape") {
      e.preventDefault();
      onCancel();
    }
  };

  return (
    <input
      ref={inputRef}
      type="text"
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      onKeyDown={handleKeyDown}
      onBlur={handleSubmit}
      placeholder={placeholder}
      maxLength={100}
      className="text-sm px-2 py-1 border border-blue-500 rounded-md bg-white outline-none w-full focus:ring-2 focus:ring-blue-200 transition-all"
    />
  );
};

export default InlineInput;

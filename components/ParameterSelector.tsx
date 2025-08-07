import React from 'react';
import { ParameterCategory } from '../types';

interface ParameterSelectorProps {
  label: string;
  category: ParameterCategory;
  options: string[];
  value: string;
  onChange: (category: ParameterCategory, value: string) => void;
  disabled?: boolean;
}

const ParameterSelector: React.FC<ParameterSelectorProps> = ({ label, category, options, value, onChange, disabled = false }) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(category, e.target.value);
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={category} className={`font-medium text-gray-700 dark:text-gray-300 ${disabled ? 'opacity-50' : ''}`}>
        {label}
      </label>
      <select
        id={category}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white disabled:opacity-60 disabled:cursor-not-allowed dark:disabled:bg-gray-700/50"
      >
        <option value="">-- Select {label.toLowerCase()} --</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ParameterSelector;
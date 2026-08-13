import { FormEvent } from 'react';

interface ProfileFieldProps {
  label: string;
  value: string;
  type?: string;
  onChange?: (val: string) => void;
  disabled?: boolean;
  placeholder?: string;
  required?: boolean;
}

export default function ProfileField({
  label,
  value,
  type = 'text',
  onChange,
  disabled = false,
  placeholder,
  required = false
}: ProfileFieldProps) {
  return (
    <div className="w-full text-left">
      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        disabled={disabled}
        placeholder={placeholder}
        required={required}
        className={`w-full border outline-none transition-all text-xs font-semibold rounded-xl px-3.5 py-2.5 ${
          disabled
            ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
            : 'bg-slate-50 border-slate-200 text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500'
        }`}
      />
    </div>
  );
}

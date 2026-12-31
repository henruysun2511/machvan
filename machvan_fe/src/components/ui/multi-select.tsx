import { Checkbox } from './checkbox';
export function MultiSelect({
  label,
  options,
  value,
  onChange,
  disabled,
}: {
  label: string;
  options: readonly { value: string; label: string; disabled?: boolean }[];
  value: readonly string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
}) {
  return (
    <fieldset disabled={disabled} className="rounded-control border border-line p-3">
      <legend className="px-1 text-sm font-bold text-ink">{label}</legend>
      {options.map((option) => (
        <label
          key={option.value}
          className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-soft"
        >
          <Checkbox
            disabled={disabled || option.disabled}
            checked={value.includes(option.value)}
            onChange={(event) =>
              onChange(
                event.target.checked
                  ? [...value, option.value]
                  : value.filter((item) => item !== option.value),
              )
            }
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}

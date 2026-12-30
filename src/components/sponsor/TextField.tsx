import { Color } from "@/enums/Color";
import { Gap } from "@/enums/Gap";
import { Rule } from "@/enums/Rule";
import { Spacing } from "@/enums/Spacing";
import { Typography } from "@/enums/Typography";
import type { TextFieldProps } from "@/types/TextFieldProps";

export function TextField({
  label,
  name,
  maxLength,
  type = "text",
  autoComplete = "off",
  isRequired = false,
  isLong = false,
}: TextFieldProps) {
  const className = `w-full ${Color.Page} ${Rule.Outline} ${Spacing.Field}`;

  return (
    <label className={`flex flex-col ${Gap.Small}`}>
      <span className={Typography.Control}>
        {label} {!isRequired && <span className={Color.Faded}>(optional)</span>}
      </span>
      {isLong ? (
        <textarea name={name} rows={6} maxLength={maxLength} required={isRequired} className={className} />
      ) : (
        <input
          name={name}
          type={type}
          maxLength={maxLength}
          required={isRequired}
          autoComplete={autoComplete}
          className={className}
        />
      )}
    </label>
  );
}

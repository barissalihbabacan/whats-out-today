export type TextFieldProps = {
  readonly label: string;
  readonly name: string;
  readonly maxLength: number;
  readonly type?: "text" | "email";
  readonly autoComplete?: string;
  readonly isRequired?: boolean;
  readonly isLong?: boolean;
};

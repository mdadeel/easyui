import { Field, PasswordInput } from "@easyui/react";

export default function Example() {
  return (
    <Field label="Password" description="At least 8 characters. Use the toggle to check it.">
      <PasswordInput placeholder="Enter your password" autoComplete="current-password" />
    </Field>
  );
}

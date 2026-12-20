import { useState } from "react";
import { Rating, Field, Label } from "@easyui/react";

export default function Example() {
  const [controlledValue, setControlledValue] = useState(3);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <section>
        <h3 style={{ marginBottom: 12, fontSize: 16, fontWeight: 600 }}>Controlled</h3>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Rating value={controlledValue} max={5} onChange={setControlledValue} />
          <code style={{ fontSize: 14, color: "var(--eui-color-fg-muted)" }}>value: {controlledValue}</code>
        </div>
      </section>

      <section>
        <h3 style={{ marginBottom: 12, fontSize: 16, fontWeight: 600 }}>Uncontrolled</h3>
        <Field>
          <Label>Rate your experience</Label>
          <Rating defaultValue={2} max={5} readOnly={false} />
        </Field>
      </section>

      <section>
        <h3 style={{ marginBottom: 12, fontSize: 16, fontWeight: 600 }}>Read-only (display only)</h3>
        <Rating value={4} max={5} readOnly />
      </section>

      <section>
        <h3 style={{ marginBottom: 12, fontSize: 16, fontWeight: 600 }}>Custom max (10 stars)</h3>
        <Rating defaultValue={7} max={10} />
      </section>
    </div>
  );
}
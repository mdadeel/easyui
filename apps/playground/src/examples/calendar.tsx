import { useState } from "react";
import { Calendar, Button } from "@easyui/react";

export default function CalendarExample() {
  const [value, setValue] = useState<Date | null>(new Date());
  const [month, setMonth] = useState<Date>(new Date());
  const [uncontrolled, setUncontrolled] = useState<Date | null>(null);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "flex-start" }}>
      <div>
        <h3 style={{ marginBottom: "12px", fontSize: "14px", fontWeight: 600 }}>
          Controlled
        </h3>
        <Calendar
          value={value}
          onSelect={setValue}
          month={month}
          onMonthChange={setMonth}
        />
        <div style={{ marginTop: "12px", fontSize: "13px", color: "var(--eui-color-fg-muted)" }}>
          Selected: {value?.toLocaleDateString() ?? "—"}
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: "12px", fontSize: "14px", fontWeight: 600 }}>
          Uncontrolled
        </h3>
        <Calendar
          value={uncontrolled}
          onSelect={setUncontrolled}
        />
        <div style={{ marginTop: "12px", fontSize: "13px", color: "var(--eui-color-fg-muted)" }}>
          Selected: {uncontrolled?.toLocaleDateString() ?? "—"}
        </div>
        <Button
          variant="ghost"
          size="sm"
          style={{ marginTop: "8px" }}
          onClick={() => setUncontrolled(null)}
        >
          Clear
        </Button>
      </div>

      <div>
        <h3 style={{ marginBottom: "12px", fontSize: "14px", fontWeight: 600 }}>
          With min / max (June 10–20, 2024)
        </h3>
        <Calendar
          min={new Date(2024, 5, 10)}
          max={new Date(2024, 5, 20)}
        />
      </div>

      <div>
        <h3 style={{ marginBottom: "12px", fontSize: "14px", fontWeight: 600 }}>
          Disabled
        </h3>
        <Calendar disabled />
      </div>
    </div>
  );
}
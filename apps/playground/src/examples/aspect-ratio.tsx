import { AspectRatio } from "@easyui/react";

export default function Example() {
  return (
    <AspectRatio ratio={16 / 9} style={{ background: "var(--eui-color-surface-overlay)", boxShadow: "inset 0 0 0 1px var(--eui-color-border)", borderRadius: 8, display: "grid", placeItems: "center" }}><span>16 : 9</span></AspectRatio>
  );
}

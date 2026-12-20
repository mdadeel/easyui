import { createRef } from "react";
import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EasyUIProvider, useEasyUIRoot } from "./easyui-provider";

describe("EasyUIProvider", () => {
  it("wraps children in the eui-root scope", () => {
    const { container } = render(
      <EasyUIProvider>
        <span>child</span>
      </EasyUIProvider>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("eui-root");
    expect(root.textContent).toBe("child");
  });

  it("forwards ref while still providing root context", () => {
    const ref = createRef<HTMLDivElement>();
    let ctxRoot: HTMLElement | null = null;
    function Probe() {
      ctxRoot = useEasyUIRoot();
      return null;
    }

    const { container } = render(
      <EasyUIProvider ref={ref}>
        <Probe />
      </EasyUIProvider>,
    );
    const root = container.firstElementChild as HTMLDivElement;
    expect(ref.current).toBe(root);
    expect(ctxRoot).toBe(root);
  });

  it("derives accent, accent-foreground, and ring from a hex accent and updates dynamically", () => {
    const { container, rerender } = render(<EasyUIProvider accent="#2563EB" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue("--eui-color-accent")).toBe("#2563eb");
    expect(root.style.getPropertyValue("--eui-color-accent-fg")).toMatch(/^#(ffffff|0a0a0a)$/);
    expect(root.style.getPropertyValue("--eui-color-ring")).toBe("#2563eb");

    rerender(<EasyUIProvider accent="#e11d48" />);
    expect(root.style.getPropertyValue("--eui-color-accent")).toBe("#e11d48");
    expect(root.style.getPropertyValue("--eui-color-ring")).toBe("#e11d48");
  });

  it("maps radius and font to variables", () => {
    const { container } = render(<EasyUIProvider radius="lg" fontFamily="Inter, sans-serif" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue("--eui-radius-base")).toBe("var(--eui-radius-lg)");
    expect(root.style.getPropertyValue("--eui-font-sans")).toBe("Inter, sans-serif");
  });

  it("sets data-theme only when theme is provided", () => {
    const { container, rerender } = render(<EasyUIProvider />);
    expect((container.firstElementChild as HTMLElement).hasAttribute("data-theme")).toBe(false);

    rerender(<EasyUIProvider theme="dark" />);
    expect((container.firstElementChild as HTMLElement).getAttribute("data-theme")).toBe("dark");
  });

  it("lets consumer inline styles override derived variables", () => {
    const { container } = render(
      <EasyUIProvider accent="#2563eb" style={{ "--eui-color-accent": "#ff0000" } as never} />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue("--eui-color-accent")).toBe("#ff0000");
  });

  it("warns and falls back to default accent on an invalid hex instead of crashing", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      const { container } = render(<EasyUIProvider accent="blue" />);
      const root = container.firstElementChild as HTMLElement;
      expect(warn).toHaveBeenCalledWith(expect.stringContaining("not a valid hex color"));
      expect(root.style.getPropertyValue("--eui-color-accent")).toBe("");
      expect(root.style.getPropertyValue("--eui-color-ring")).toBe("");
    } finally {
      warn.mockRestore();
    }
  });
});

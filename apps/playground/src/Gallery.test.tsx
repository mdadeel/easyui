import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Gallery } from "./Gallery";
import buttonSource from "./examples/button.tsx?raw";

describe("component discovery", () => {
  beforeEach(() => { window.history.replaceState(null, "", "/"); localStorage.clear(); });
  afterEach(() => { cleanup(); vi.restoreAllMocks(); window.history.replaceState(null, "", "/"); });

  it("shows useful, readable answers about the project", () => {
    render(<Gallery />);
    const faq = within(screen.getByRole("region", { name: "Questions, answered." }));
    expect(faq.getByRole("heading", { name: "What is EasyUI?" })).toBeInTheDocument();
    expect(faq.getByText(/Clone the repository, install dependencies/)).toBeInTheDocument();
    expect(faq.getByRole("link", { name: /Read the setup guide/ })).toHaveAttribute("href", "/getting-started/");
  });

  it("filters actual examples by search and category and can recover from no results", async () => {
    const user = userEvent.setup();
    render(<Gallery />);
    const search = screen.getByRole("textbox", { name: "Search components" });
    await user.type(search, "dialog");
    expect(screen.getByRole("article", { name: "Alert dialog — open details" })).toBeInTheDocument();
    expect(screen.queryByRole("article", { name: /^Button — / })).not.toBeInTheDocument();
    await user.clear(search);
    await user.type(search, "not-a-component");
    expect(screen.getByText("Nothing here just yet")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Explore all components/ }));
    expect(screen.getByRole("article", { name: /^Button — / })).toBeInTheDocument();
  });

  it("persists saved examples and makes them accessible from the collection", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Gallery />);
    await user.click(screen.getByRole("button", { name: "Save Button to favorites" }));
    expect(JSON.parse(localStorage.getItem("easyui-favorites") || "[]")).toContain("button");
    unmount();
    render(<Gallery />);
    await user.click(screen.getByRole("button", { name: /Saved \(1\)/ }));
    expect(screen.getByRole("article", { name: /^Button — / })).toBeInTheDocument();
    expect(screen.queryByRole("article", { name: /^Card — / })).not.toBeInTheDocument();
  });

  it("renders a clean component URL with a crawlable details link", () => {
    window.history.replaceState(null, "", "/components/button/");
    render(<Gallery />);
    expect(screen.getByRole("heading", { name: "Button", level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Read the setup guide/ })).toHaveAttribute("href", "/getting-started/");
  });

  it("keeps cards keyboard-focusable with a clear open-details label", () => {
    render(<Gallery />);
    const card = screen.getByRole("article", { name: "Button — open details" });
    expect(card).toHaveAttribute("tabindex", "0");
    const trigger = screen.getByRole("button", { name: "Save Button to favorites" });
    expect(trigger.closest(".gallery-card")).toBe(card);
  });

  it("provides verified API guidance, states and related component links", () => {
    window.history.replaceState(null, "", "/components/button/");
    render(<Gallery />);
    expect(screen.getByRole("heading", { name: "Variants and states" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Disabled" })).toBeDisabled();
    expect(screen.getByRole("heading", { name: "API reference" })).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: "loading" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Accessibility" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Toggle/ })).toHaveAttribute("href", "/components/toggle/");
  });

  it("offers minimal usage while preserving the full live example and copy", async () => {
    const user = userEvent.setup();
    render(<Gallery />);
    await user.click(screen.getByRole("article", { name: "Button — open details" }));
    const dialog = await screen.findByRole("dialog", { name: "Button" });
    const code = within(dialog).getByLabelText("Button example source");
    expect(code).toHaveTextContent("Learn more");
    expect(code.textContent).toBe(buttonSource);
    await user.selectOptions(within(dialog).getByLabelText("Example source"), "minimal");
    expect(within(dialog).getByLabelText("Button example source")).toHaveTextContent("Get started");
    expect(within(dialog).getByLabelText("Button example source")).not.toHaveTextContent("Learn more");
    const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    await user.click(within(dialog).getByRole("button", { name: "Copy code" }));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("return <Button>Get started</Button>"));
    await user.selectOptions(within(dialog).getByLabelText("Example source"), "full");
    expect(within(dialog).getByLabelText("Button example source")).toHaveTextContent("Learn more");
    expect(within(dialog).getByRole("button", { name: "Copy code" })).toBeInTheDocument();
  });

  it("shows the same example source in a deep-linked detail page", async () => {
    window.location.hash = "#component/switch";
    const user = userEvent.setup();
    render(<Gallery />);
    expect(screen.getByRole("heading", { name: "Switch", level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("switch", { name: "Push notifications" })).toBeChecked();
    await user.click(screen.getByRole("button", { name: "View code" }));
    expect(await screen.findByRole("dialog", { name: "Switch" })).toBeInTheDocument();
    const code = screen.getByLabelText("Switch example source");
    expect(code.textContent).toContain('label="Push notifications"');
    expect(code.textContent).toContain("defaultChecked");
  });

  it("opens code in a dialog without replacing the gallery and restores focus on close", async () => {
    const user = userEvent.setup();
    render(<Gallery />);
    const trigger = screen.getByRole("article", { name: "Button — open details" });
    await user.click(trigger);
    const dialog = await screen.findByRole("dialog", { name: "Button" });
    expect(within(dialog).getByLabelText("Button example source")).toHaveTextContent('import { Button }');
    await user.click(within(dialog).getByRole("button", { name: "Preview" }));
    expect(within(dialog).getByRole("button", { name: "Get started" })).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: "Button" })).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(screen.getByRole("heading", { name: /Discover components/ })).toBeInTheDocument();
  });

  it("keeps live previews separate from card actions and does not duplicate form ids in the dialog", async () => {
    const user = userEvent.setup();
    render(<Gallery />);
    const card = screen.getByRole("article", { name: "Textarea — open details" });
    const preview = card.querySelector(".stage-content")!;
    expect(within(preview as HTMLElement).queryByRole("button", { name: /View Textarea code/ })).not.toBeInTheDocument();
    await user.click(card);
    const dialog = await screen.findByRole("dialog", { name: "Textarea" });
    await user.click(within(dialog).getByRole("button", { name: "Preview" }));
    const input = within(dialog).getByLabelText("Message");
    await user.type(input, "Hello");
    expect(input).toHaveValue("Hello");
    expect(document.querySelectorAll('#message')).toHaveLength(1);
  });

  it("filters to composed patterns and opens their real example code", async () => {
    const user = userEvent.setup();
    render(<Gallery />);
    const filters = screen.getByLabelText("Component categories");
    await user.click(within(filters).getByRole("button", { name: "Patterns" }));
    expect(screen.getByRole("article", { name: /Project overview — / })).toBeInTheDocument();
    expect(screen.queryByRole("article", { name: /^Button — / })).not.toBeInTheDocument();
    await user.click(screen.getByRole("article", { name: "Project overview — open details" }));
    const dialog = await screen.findByRole("dialog", { name: "Project overview" });
    expect(within(dialog).getByLabelText("Project overview example source")).toHaveTextContent("Project progress");
  });

  it("keeps invite and billing examples interactive without implying real transactions", async () => {
    window.location.hash = "#component/team-invite";
    const user = userEvent.setup();
    const { unmount } = render(<Gallery />);
    await user.type(screen.getByRole("textbox", { name: "Email address" }), "maker@example.com");
    await user.click(screen.getByRole("button", { name: /Prepare invite/ }));
    expect(screen.getByRole("status")).toHaveTextContent("No email was sent");
    unmount();
    window.location.hash = "#component/pricing-plan";
    render(<Gallery />);
    expect(screen.getByText("$19")).toBeInTheDocument();
    await user.click(screen.getByRole("switch", { name: "Annual billing" }));
    expect(screen.getByText("$15")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Choose studio" }));
    expect(screen.getByRole("status")).toHaveTextContent("no purchase is made");
  });

  it("keeps preview controls usable and exposes copied code", async () => {
    window.location.hash = "#component/tabs";
    const user = userEvent.setup();
    render(<Gallery />);
    const tabs = screen.getByRole("tablist", { name: "Workspace sections" });
    await user.click(within(tabs).getByRole("tab", { name: "Activity" }));
    expect(screen.getByText("You're all caught up.")).toBeVisible();
    const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    await user.click(screen.getByRole("button", { name: "View code" }));
    await screen.findByRole("dialog", { name: "Tabs" });
    await user.click(screen.getByRole("button", { name: "Copy code" }));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('TabsTab value="activity"'));
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
  });

  it("provides a component quick switcher on detail pages and reserves ↗ for external links", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<Gallery />);
    for (const link of screen.getAllByRole("link")) {
      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("/")) {
        expect(link.textContent).not.toContain("↗");
      }
    }
    unmount();
    window.history.replaceState(null, "", "/components/button/");
    render(<Gallery />);
    const switcher = screen.getByRole("combobox", { name: "Switch component" });
    expect(switcher).toHaveTextContent("Button");
    await user.click(switcher);
    expect(await screen.findByRole("option", { name: "Toggle" })).toBeInTheDocument();
    for (const link of screen.getAllByRole("link")) {
      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("/")) {
        expect(link.textContent).not.toContain("↗");
      }
    }
  });
});

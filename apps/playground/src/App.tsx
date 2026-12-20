import { useEffect, useState } from "react";
import { readPreviewTheme, savePreviewTheme, systemFont } from "./previewTheme";
import { ComponentsDemo } from "./ComponentsDemo";
import { SiteHeader } from "./SiteHeader";
import {
  Badge,
  Button,
  Card,
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Link,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  Separator,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
  Skeleton,
  ToastProvider,
  toast,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
  Avatar,
  AvatarFallback,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  EasyUIProvider,
  Field,
  Input,
  Radio,
  RadioGroup,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  getAccentPalette,
  isHexColor,
  type EasyUIRadius,
  type EasyUITheme,
} from "@easyui/react";

type Preset = { id: string; label: string; accent: string | undefined };

const PRESETS: Preset[] = [
  { id: "ink", label: "Forest", accent: undefined },
  { id: "blue", label: "Blue", accent: "#2563eb" },
  { id: "violet", label: "Violet", accent: "#7c3aed" },
  { id: "emerald", label: "Emerald", accent: "#059669" },
  { id: "amber", label: "Amber", accent: "#d97706" },
  { id: "rose", label: "Rose", accent: "#e11d48" },
];

const RADII: EasyUIRadius[] = ["none", "sm", "md", "lg", "full"];

const FONTS = {
  geist: { label: "Geist", value: undefined },
  system: { label: "System", value: systemFont },
} as const;

type FontKey = keyof typeof FONTS;

const TEAMS = [
  { value: "design", label: "Design" },
  { value: "engineering", label: "Engineering" },
  { value: "growth", label: "Growth" },
];

function normalize(hex: string): string {
  const v = hex.replace(/^#/, "");
  return "#" + (v.length === 3 ? v.split("").map((c) => c + c).join("") : v).toLowerCase();
}

/**
 * The page itself is NOT themed. Only the preview surface is wrapped in
 * EasyUIProvider, so the accent, radius, font, and mode you pick affect the
 * components on the right and nothing else.
 */
export function App() {
  const [initialTheme] = useState(readPreviewTheme);
  const [accent, setAccent] = useState<string | undefined>(initialTheme.accent);
  const [draft, setDraft] = useState(initialTheme.accent ?? "#315f49");
  const [radius, setRadius] = useState<EasyUIRadius>(initialTheme.radius);
  const [font, setFont] = useState<FontKey>(initialTheme.font);
  const [mode, setMode] = useState<EasyUITheme>(initialTheme.mode);
  useEffect(() => { savePreviewTheme({ accent, radius, font, mode }); }, [accent, radius, font, mode]);
  
  // Demo state for form examples
  const [email, setEmail] = useState("");
  const [team, setTeam] = useState<string | null>(null);
  const [digest, setDigest] = useState(true);
  const [notify, setNotify] = useState(false);
  const [plan, setPlan] = useState("free");
  const [teamItem, setTeamItem] = useState<{ value: string; label: string } | null>(null);
  const [onlyMine, setOnlyMine] = useState(false);
  const emailError =
    email.length > 0 && !/^\S+@\S+\.\S+$/.test(email) ? "Enter an email like name@company.com." : undefined;

  // Accordion open state
  const [openSections, setOpenSections] = useState<Set<string>>(new Set(["accent", "radius", "font", "theme"]));

  const palette = accent ? getAccentPalette(accent) : null;
  const passes = palette ? palette.contrast >= 4.5 : true;

  function applyDraft(value: string) {
    setDraft(value);
    if (isHexColor(value)) setAccent(value);
  }

  function toggleSection(name: string) {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  }

  return (
    <div className="page">
      <SiteHeader />

      <main className="page__main">
        <section className="intro">
          <p className="eyebrow">Playground</p>
          <h1 className="title">Pick a brand color. Everything follows.</h1>
          <p className="lede">
            Change the accent, radius, font, or mode. Your choices are saved on this device and follow you to the collection previews.
          </p>
        </section>

        <div className="layout">
          {/* Controls Panel — Accordion sections */}
          <aside className="panel" aria-label="Theme controls">
            <div className="controls-accordion">
              {/* Accent Section */}
              <section className="accordion-item" data-state={openSections.has("accent") ? "open" : "closed"}>
                <button
                  type="button"
                  className="accordion-trigger"
                  onClick={() => toggleSection("accent")}
                  aria-expanded={openSections.has("accent")}
                  aria-controls="accordion-panel-accent"
                >
                  <span>Color</span>
                  <svg className="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <div id="accordion-panel-accent" className="accordion-panel" role="region">
                  <fieldset className="field">
                    <legend className="field__label">Accent presets</legend>
                    <div className="swatches">
                      {PRESETS.map((p) => {
                        const active = accent === p.accent;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            className="swatch"
                            aria-pressed={active}
                            aria-label={`${p.label} accent`}
                            title={p.label}
                            data-active={active || undefined}
                            style={{ background: p.accent ?? "#315f49" }}
                            onClick={() => {
                              setAccent(p.accent);
                              setDraft(p.accent ?? "#315f49");
                            }}
                          />
                        );
                      })}
                    </div>
                    <div className="color-input">
                      <input
                        type="color"
                        aria-label="Custom accent color"
                        value={isHexColor(draft) ? normalize(draft) : "#2563eb"}
                        onChange={(e) => applyDraft(e.target.value)}
                      />
                      <input
                        type="text"
                        aria-label="Accent hex value"
                        aria-invalid={!isHexColor(draft) || undefined}
                        value={draft}
                        spellCheck={false}
                        onChange={(e) => applyDraft(e.target.value)}
                      />
                    </div>
                    <p className={passes ? "hint" : "hint hint--warn"} aria-live="polite">
                      {palette
                        ? `Text on accent: ${palette.accentForeground} · contrast ${palette.contrast.toFixed(1)}:1${passes ? "" : " (below AA)"}`
                        : "Default forest. Enter a hex value or choose a preset."}
                    </p>
                  </fieldset>
                </div>
              </section>

              {/* Radius Section */}
              <section className="accordion-item" data-state={openSections.has("radius") ? "open" : "closed"}>
                <button
                  type="button"
                  className="accordion-trigger"
                  onClick={() => toggleSection("radius")}
                  aria-expanded={openSections.has("radius")}
                  aria-controls="accordion-panel-radius"
                >
                  <span>Radius</span>
                  <svg className="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <div id="accordion-panel-radius" className="accordion-panel" role="region">
                  <fieldset className="field">
                    <legend className="field__label">Corner radius</legend>
                    <div className="segmented" role="radiogroup" aria-label="Corner radius">
                      {RADII.map((r) => (
                        <button
                          key={r}
                          type="button"
                          role="radio"
                          aria-checked={radius === r}
                          className="segmented__item"
                          onClick={() => setRadius(r)}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </div>
              </section>

              {/* Font Section */}
              <section className="accordion-item" data-state={openSections.has("font") ? "open" : "closed"}>
                <button
                  type="button"
                  className="accordion-trigger"
                  onClick={() => toggleSection("font")}
                  aria-expanded={openSections.has("font")}
                  aria-controls="accordion-panel-font"
                >
                  <span>Font</span>
                  <svg className="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <div id="accordion-panel-font" className="accordion-panel" role="region">
                  <fieldset className="field">
                    <legend className="field__label">Font family</legend>
                    <div className="segmented" role="radiogroup" aria-label="Font">
                      {(Object.keys(FONTS) as FontKey[]).map((key) => (
                        <button
                          key={key}
                          type="button"
                          role="radio"
                          aria-checked={font === key}
                          className="segmented__item"
                          onClick={() => setFont(key)}
                        >
                          {FONTS[key].label}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </div>
              </section>

              {/* Theme/Mode Section */}
              <section className="accordion-item" data-state={openSections.has("theme") ? "open" : "closed"}>
                <button
                  type="button"
                  className="accordion-trigger"
                  onClick={() => toggleSection("theme")}
                  aria-expanded={openSections.has("theme")}
                  aria-controls="accordion-panel-theme"
                >
                  <span>Theme</span>
                  <svg className="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <div id="accordion-panel-theme" className="accordion-panel" role="region">
                  <fieldset className="field">
                    <legend className="field__label">Color mode</legend>
                    <div className="segmented" role="radiogroup" aria-label="Mode">
                      {(["light", "dark"] as EasyUITheme[]).map((m) => (
                        <button
                          key={m}
                          type="button"
                          role="radio"
                          aria-checked={mode === m}
                          className="segmented__item"
                          onClick={() => setMode(m)}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </div>
              </section>

              <button
                type="button"
                className="theme-reset"
                onClick={() => {
                  setAccent(undefined);
                  setDraft("#315f49");
                  setRadius("md");
                  setFont("geist");
                  setMode("light");
                }}
              >
                Reset theme
              </button>
              <p className="hint">Theme choices are saved on this device. <a href="/">Explore them in the collection →</a></p>
            </div>
          </aside>

          {/* Preview Area — Large card showing live themed components */}
          <EasyUIProvider
            className="preview"
            accent={accent}
            radius={radius}
            fontFamily={FONTS[font].value}
            theme={mode}
            aria-label="Component preview"
          >
            <ToastProvider>
              <section className="card" aria-labelledby="buttons-heading">
                <h2 id="buttons-heading" className="card__title">
                  Buttons
                </h2>

                <div className="row">
                  <Button>Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="danger">Delete</Button>
                </div>

                <div className="row">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </div>

                <div className="row">
                  <Button loading>Saving</Button>
                  <Button disabled>Disabled</Button>
                </div>
              </section>

              <section className="card" aria-labelledby="form-heading">
                <p className="eyebrow">Invite</p>
                <h2 id="form-heading" className="card__title">
                  Add a teammate
                </h2>

                <div className="form-grid">
                  <Field label="Work email" description="We'll send the invite here." error={emailError}>
                    <Input
                      type="email"
                      autoComplete="email"
                      placeholder="maya@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </Field>

                  <Field label="Team">
                    <Select items={TEAMS} value={team} onValueChange={(v) => setTeam(v as string)}>
                      <SelectTrigger aria-label="Team">
                        <SelectValue placeholder="Choose a team" />
                      </SelectTrigger>
                      <SelectContent>
                        {TEAMS.map((t) => (
                          <SelectItem key={t.value} value={t.value}>
                            {t.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                <div className="row row--end">
                  <Dialog>
                    <DialogTrigger render={<Button variant="secondary">Remove access</Button>} />
                    <DialogContent>
                      <DialogTitle>Remove access for this team?</DialogTitle>
                      <DialogDescription>
                        Members keep their work, but they lose access to the team's projects.
                      </DialogDescription>
                      <DialogFooter>
                        <DialogClose render={<Button variant="ghost">Keep access</Button>} />
                        <Button variant="danger">Remove access</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <Button disabled={!email || !!emailError || !team}>Send invite</Button>
                </div>
              </section>

              <Card aria-labelledby="workspace-heading">
                <CardHeader>
                  <div className="row row--between">
                    <CardTitle id="workspace-heading">Workspace</CardTitle>
                    <Tooltip>
                      <TooltipTrigger render={<Button variant="ghost" size="sm">Copy link</Button>} />
                      <TooltipContent>Copy the invite link</TooltipContent>
                    </Tooltip>
                  </div>
                  <CardDescription>Choose what this workspace sends and where notes live.</CardDescription>
                </CardHeader>

                <Tabs defaultValue="general">
                  <TabsList aria-label="Workspace sections">
                    <TabsTab value="general">General</TabsTab>
                    <TabsTab value="notes">Notes</TabsTab>
                  </TabsList>
                  <TabsPanel value="general">
                    <CardContent>
                      <Switch
                        label="Notify on new sign-ins"
                        description="Email the workspace owner when someone signs in from a new device."
                        checked={notify}
                        onCheckedChange={setNotify}
                      />
                      <Checkbox
                        label="Weekly digest"
                        description="One summary email every Monday."
                        checked={digest}
                        onCheckedChange={setDigest}
                      />
                    </CardContent>
                  </TabsPanel>
                  <TabsPanel value="notes">
                    <CardContent>
                      <Field label="Onboarding notes" description="Shown to new members on their first day.">
                        <Textarea rows={4} placeholder="Where to start, who to ask, what to read first." />
                      </Field>
                    </CardContent>
                  </TabsPanel>
                </Tabs>

                <CardFooter>
                  <Button variant="secondary" size="sm">Discard</Button>
                  <Button size="sm">Save changes</Button>
                </CardFooter>
              </Card>

              <Card aria-labelledby="overlays-heading">
                <CardHeader>
                  <CardTitle id="overlays-heading">Overlays and feedback</CardTitle>
                  <CardDescription>
                    Popovers, menus, sheets, and toasts share the same tokens, focus ring, and motion.
                  </CardDescription>
                </CardHeader>

                <Combobox
                  items={TEAMS}
                  itemToStringLabel={(t: { label: string }) => t.label}
                  value={teamItem}
                  onValueChange={(v) => setTeamItem(v as { value: string; label: string } | null)}
                >
                  <Field label="Team to notify" description="Search by name.">
                    <ComboboxInput placeholder="Search teams" />
                  </Field>
                  <ComboboxContent>
                    <ComboboxEmpty>No team matches that search.</ComboboxEmpty>
                    <ComboboxList>
                      {(team: { value: string; label: string }) => (
                        <ComboboxItem key={team.value} value={team}>
                          {team.label}
                        </ComboboxItem>
                      )}
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>

                <div className="row">
                  <Popover>
                    <PopoverTrigger render={<Button variant="secondary">Filters</Button>} />
                    <PopoverContent align="start">
                      <PopoverTitle>Filter projects</PopoverTitle>
                      <PopoverDescription>Changes apply as soon as you pick them.</PopoverDescription>
                      <div className="stack">
                        <Checkbox
                          label="Only my projects"
                          checked={onlyMine}
                          onCheckedChange={setOnlyMine}
                        />
                      </div>
                    </PopoverContent>
                  </Popover>

                  <DropdownMenu>
                    <DropdownMenuTrigger render={<Button variant="secondary">More</Button>} />
                    <DropdownMenuContent>
                      <DropdownMenuGroup>
                        <DropdownMenuItem onClick={() => toast({ title: "Renamed", description: "The project now has its new name." })}>
                          Rename
                        </DropdownMenuItem>
                        <DropdownMenuItem>Duplicate</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => toast({ title: "Project archived", type: "error" })}>
                          Archive
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <Sheet>
                    <SheetTrigger render={<Button variant="ghost">Open menu</Button>} />
                    <SheetContent side="left">
                      <SheetTitle>Navigation</SheetTitle>
                      <SheetDescription>On small screens, the sidebar opens here.</SheetDescription>
                      <nav className="stack" aria-label="Sheet navigation">
                        <Link href="#">Projects</Link>
                        <Link href="#">Members</Link>
                        <Link href="#">Billing</Link>
                      </nav>
                    </SheetContent>
                  </Sheet>

                  <Button
                    variant="primary"
                    onClick={() =>
                      toast({
                        title: "Invite sent",
                        description: "Maya has 48 hours to join the design team.",
                        type: "success",
                      })
                    }
                  >
                    Show a toast
                  </Button>
                </div>

                <Separator />

                <div className="row">
                  <Badge variant="accent">New</Badge>
                  <Badge variant="outline">Beta</Badge>
                  <Badge variant="danger">Failed</Badge>
                  <Link href="#">Read the docs</Link>
                </div>

                <div className="stack" aria-hidden="true">
                  <Skeleton style={{ width: "70%" }} />
                  <Skeleton style={{ width: "45%" }} />
                </div>
              </Card>

              <Card aria-labelledby="account-heading">
                <CardHeader>
                  <div className="row">
                    <Avatar size="lg">
                      <AvatarFallback>MR</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle id="account-heading">Maya Rahman</CardTitle>
                      <CardDescription>maya@company.com</CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <RadioGroup aria-label="Plan" value={plan} onValueChange={(v) => setPlan(v as string)}>
                  <Radio value="free" label="Free" description="Up to 3 projects and 2 members." />
                  <Radio value="pro" label="Pro" description="Unlimited projects, roles, and audit logs." />
                </RadioGroup>

                <Accordion>
                  <AccordionItem value="billing">
                    <AccordionTrigger>Who receives invoices?</AccordionTrigger>
                    <AccordionPanel>Invoices go to the workspace owner, with a copy to billing.</AccordionPanel>
                  </AccordionItem>
                  <AccordionItem value="seats">
                    <AccordionTrigger>What counts as a seat?</AccordionTrigger>
                    <AccordionPanel>Each person with access counts as one seat. Guests are free.</AccordionPanel>
                  </AccordionItem>
                </Accordion>

                <CardFooter>
                  <AlertDialog>
                    <AlertDialogTrigger render={<Button variant="danger" size="sm">Delete account</Button>} />
                    <AlertDialogContent>
                      <AlertDialogTitle>Delete your account?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Your projects and files are removed after 30 days. You can cancel before then.
                      </AlertDialogDescription>
                      <AlertDialogFooter>
                        <AlertDialogClose render={<Button variant="ghost">Keep account</Button>} />
                        <Button variant="danger">Delete account</Button>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </CardFooter>
              </Card>

              <ComponentsDemo />
            </ToastProvider>
          </EasyUIProvider>
        </div>
      </main>
    </div>
  );
}
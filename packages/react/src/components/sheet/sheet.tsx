import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type ElementType,
} from "react";
import { cn } from "../../lib/cn";
import { useEasyUIRoot } from "../../provider/easyui-provider";

type StaticClass<T extends ElementType> = Omit<ComponentPropsWithoutRef<T>, "className"> & {
  className?: string;
};

/**
 * A modal panel that slides in from an edge. Same focus trap, Escape, and focus
 * return as Dialog. Use `side="left"` for navigation drawers on mobile.
 *
 * @example
 * <Sheet>
 *   <SheetTrigger render={<Button variant="ghost">Menu</Button>} />
 *   <SheetContent side="left">
 *     <SheetTitle>Navigation</SheetTitle>
 *   </SheetContent>
 * </Sheet>
 */
export const Sheet = BaseDialog.Root;

export const SheetTrigger = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof BaseDialog.Trigger>
>(function SheetTrigger(props, ref) {
  return <BaseDialog.Trigger ref={ref} data-slot="sheet-trigger" {...props} />;
});
SheetTrigger.displayName = "SheetTrigger";

export const SheetClose = forwardRef<
  ComponentRef<typeof BaseDialog.Close>,
  ComponentPropsWithoutRef<typeof BaseDialog.Close>
>(function SheetClose(props, ref) {
  return <BaseDialog.Close ref={ref} data-slot="sheet-close" {...props} />;
});
SheetClose.displayName = "SheetClose";

export const SheetTitle = forwardRef<
  ComponentRef<typeof BaseDialog.Title>,
  ComponentPropsWithoutRef<typeof BaseDialog.Title>
>(function SheetTitle(props, ref) {
  return <BaseDialog.Title ref={ref} data-slot="sheet-title" {...props} />;
});
SheetTitle.displayName = "SheetTitle";

export const SheetDescription = forwardRef<
  ComponentRef<typeof BaseDialog.Description>,
  ComponentPropsWithoutRef<typeof BaseDialog.Description>
>(function SheetDescription(props, ref) {
  return <BaseDialog.Description ref={ref} data-slot="sheet-description" {...props} />;
});
SheetDescription.displayName = "SheetDescription";

export const SheetContent = forwardRef<
  ComponentRef<typeof BaseDialog.Popup>,
  StaticClass<typeof BaseDialog.Popup> & { side?: "left" | "right" | "bottom" }
>(function SheetContent({ side = "right", className, children, ...props }, ref) {
  const root = useEasyUIRoot();
  return (
    <BaseDialog.Portal container={root ?? undefined}>
      <BaseDialog.Backdrop data-slot="sheet-backdrop" className="eui-sheet__backdrop" />
      <BaseDialog.Popup
        ref={ref}
        data-slot="sheet-content"
        data-side={side}
        className={cn("eui-sheet", `eui-sheet--${side}`, className)}
        {...props}
      >
        {children}
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  );
});
SheetContent.displayName = "SheetContent";

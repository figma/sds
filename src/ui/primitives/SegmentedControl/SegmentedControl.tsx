import clsx from "clsx";
import {
  ToggleButton as RACToggleButton,
  ToggleButtonGroup as RACToggleButtonGroup,
  type ToggleButtonGroupProps as RACToggleButtonGroupProps,
  type ToggleButtonProps as RACToggleButtonProps,
} from "react-aria-components";
import "./segmented-control.css";

export type SegmentedControlProps = Omit<
  RACToggleButtonGroupProps,
  "orientation"
>;

/**
 * A row of joined buttons where one (or more) can be selected.
 * Defaults to single selection. Each option is a `SegmentedControlItem`
 * with a unique `id`.
 */
export function SegmentedControl({
  className,
  selectionMode = "single",
  ...props
}: SegmentedControlProps) {
  const classNames = clsx(className, "segmented-control");
  return (
    <RACToggleButtonGroup
      className={classNames}
      selectionMode={selectionMode}
      {...props}
    />
  );
}

export type SegmentedControlItemProps = RACToggleButtonProps;

export function SegmentedControlItem({
  className,
  ...props
}: SegmentedControlItemProps) {
  const classNames = clsx(className, "segmented-control-item");
  return <RACToggleButton className={classNames} {...props} />;
}

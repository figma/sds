import type { Meta, StoryObj } from "@storybook/react";
import { SegmentedControl, SegmentedControlItem } from "primitives";
import { ComponentProps } from "react";

const meta: Meta<typeof SegmentedControl> = {
  component: SegmentedControl,
  title: "SDS Primitives/Segmented Control",
  parameters: { layout: "centered" },
};
export default meta;

export const StorySegmentedControl: StoryObj<
  ComponentProps<typeof SegmentedControl>
> = {
  name: "Segmented Control",
  args: { selectionMode: "single", defaultSelectedKeys: ["day"] },
  render: (args) => (
    <SegmentedControl aria-label="Time range" {...args}>
      <SegmentedControlItem id="day">Day</SegmentedControlItem>
      <SegmentedControlItem id="week">Week</SegmentedControlItem>
      <SegmentedControlItem id="month">Month</SegmentedControlItem>
      <SegmentedControlItem id="quarter">Quarter</SegmentedControlItem>
      <SegmentedControlItem id="year">Year</SegmentedControlItem>
    </SegmentedControl>
  ),
};

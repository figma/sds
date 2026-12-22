// url=<FIGMA_SEGMENTED_CONTROL_SEGMENTED_CONTROL>
// source=https://github.com/yunitagrimaldi/sds/blob/main/src/ui/primitives/SegmentedControl/SegmentedControl.tsx
// component=SegmentedControl
import figma from "figma"
// The "_Segmented control base" items start with an underscore, so Figma does
// not publish them to the library and they can't be mapped on their own. The
// example below therefore shows the same five options as the design.
export default {
  id: "SegmentedControl",
  imports: [
    'import { SegmentedControl, SegmentedControlItem } from "primitives";',
  ],
  example: figma.code`<SegmentedControl aria-label="Options" defaultSelectedKeys={["1"]}>
      <SegmentedControlItem id="1">Button</SegmentedControlItem>
      <SegmentedControlItem id="2">Button</SegmentedControlItem>
      <SegmentedControlItem id="3">Button</SegmentedControlItem>
      <SegmentedControlItem id="4">Button</SegmentedControlItem>
      <SegmentedControlItem id="5">Button</SegmentedControlItem>
    </SegmentedControl>`,
  metadata: { nestable: true },
}

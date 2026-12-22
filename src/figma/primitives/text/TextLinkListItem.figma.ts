// url=<FIGMA_TEXT_TEXT_LINK_LIST_ITEM>
// source=https://github.com/yunitagrimaldi/sds/blob/main/src/ui/primitives/Text/Text.tsx
// component=TextListItem

import figma from "figma"

const text = figma.selectedInstance.getString("Text")

export default {
  id: "TextListItem",
  imports: ['import { TextLink, TextListItem } from "primitives";'],
  example: figma.code`<TextListItem>
      <TextLink href="#">${text}</TextLink>
    </TextListItem>`,
  metadata: { nestable: true },
}

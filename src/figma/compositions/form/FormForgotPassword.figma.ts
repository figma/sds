// url=<FIGMA_FORMS_FORM_FORGOT_PASSWORD>
// source=https://github.com/yunitagrimaldi/sds/blob/main/src/ui/compositions/Forms/Forms.tsx
// component=FormBox

import figma from "figma"

const children = figma.properties.children(["Input Field", "Button Group"])

export default {
  id: "FormBox",
  imports: ['import { FormBox } from "compositions";'],
  example: figma.code`<FormBox onSubmit={() => {}}>${children}</FormBox>`,
  metadata: { nestable: true },
}

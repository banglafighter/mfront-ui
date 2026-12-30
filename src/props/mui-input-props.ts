import type { UIComponentProps } from "mfront-core"
import type { InputPropsBase, InputType } from "./mui-input-common-props.ts"

export type WebInputProps = InputPropsBase & {
    type: InputType
} & UIComponentProps<"input">

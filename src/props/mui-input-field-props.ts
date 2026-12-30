import type { UIComponentProps } from "mfront-core"
import type { InputType, WebDefaultInputFieldPropsBase } from "./mui-input-common-props.ts"

export interface WebInputFieldPropsBase extends WebDefaultInputFieldPropsBase {
    type?: InputType
}

export type WebInputFieldProps = WebInputFieldPropsBase & UIComponentProps<"input"> & UIComponentProps<"textarea">
export type WebInputNumberFieldProps = WebInputFieldPropsBase & {
    step?: number | string | undefined
    min?: number | string | undefined
    max?: number | string | undefined
} & UIComponentProps<"input">

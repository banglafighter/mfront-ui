import type { WebDefaultInputFieldPropsBase } from "./mui-input-common-props.ts"
import type { UIComponentProps } from "mfront-core"
import type { FieldValueType } from "./mui-field-engine-props.ts"

export type CheckFieldType = "checkbox" | "switch"

export type WebCheckFieldProps = WebDefaultInputFieldPropsBase & {
    type?: CheckFieldType
    sendValue?: FieldValueType
} & Omit<UIComponentProps<"input">, "defaultValue">

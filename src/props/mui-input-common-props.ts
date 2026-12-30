import type { MUIDefaultProps } from "../common/mui-default-props.ts"
import type { UINode } from "mfront-core"
import type { FieldValueType, WebFieldEngineProps } from "./mui-field-engine-props.ts"
import type { WebGridItemPropsBase } from "./mui-grid-props.ts"

export type InputType = "text" | "textarea" | "password" | "email" | "search" | "number" | "time"
export type AllInputType = InputType | "radio" | "checkbox" | "select" | "file" | "date" | "radioButton"

export interface InputDataValidator {
    validate(name: string, value: FieldValueType, values: Record<string, FieldValueType>, field: InputFieldPropsBase): boolean
}

export interface InputPropsBase extends MUIDefaultProps {
    name: string
}

export interface InputFramePropsBase extends WebGridItemPropsBase {
    label?: string | UINode
    labelNext?: UINode

    required?: boolean
    errorText?: string

    hintsText?: string | UINode
    isError?: boolean
    groupName?: string
}

export interface InputFieldPropsBase extends InputPropsBase, InputFramePropsBase {
    validator?: InputDataValidator
    isHidden?: boolean
    specType?: AllInputType
    defaultValue?: FieldValueType
}

export interface WebDefaultInputFieldPropsBase extends InputFieldPropsBase {
    inputClassName?: string
    engine?: WebFieldEngineProps
}

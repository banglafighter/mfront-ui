import type { AllInputType, InputPropsBase, WebDefaultInputFieldPropsBase } from "./mui-input-common-props.ts"
import type { FieldGroupType, WebFieldGroupProps } from "./mui-field-group-props.ts"
import type { WebSelectFieldProps } from "./mui-select-field-props.ts"
import type { FieldValueType } from "./mui-field-engine-props.ts"
import type { WebFileFieldProps } from "./mui-file-field-props.ts"
import type { WebDateTimeFieldProps } from "./mui-date-time-field-props.ts"
import type { WebCheckFieldProps } from "./mui-check-field-props.ts"
import type { WebInputNumberFieldProps } from "./mui-input-field-props.ts"
import type { UINode } from "mfront-core"
import type { WebGridItemPropsBase } from "./mui-grid-props.ts"
import type { WebRadioButtonFieldProps } from "./mui-radio-button-field-props.ts"

export interface WebFieldBreak extends InputPropsBase, WebGridItemPropsBase {
    specType?: AllInputType | "break"
    groupType?: FieldGroupType
    content: UINode
}

export type WebFieldAllTypeProps =
    | WebDefaultInputFieldPropsBase
    | WebFieldGroupProps
    | WebSelectFieldProps
    | WebInputNumberFieldProps
    | WebFileFieldProps
    | WebDateTimeFieldProps
    | WebCheckFieldProps
    | WebFieldBreak

export interface WebFieldSpec {
    getSpecList(): WebFieldAllTypeProps[]
    text(spec: WebFieldGroupProps): WebFieldSpec
    email(spec: WebFieldGroupProps): WebFieldSpec
    time(spec: WebFieldGroupProps): WebFieldSpec
    password(spec: WebFieldGroupProps): WebFieldSpec
    textarea(spec: WebFieldGroupProps): WebFieldSpec
    select(spec: WebSelectFieldProps): WebFieldSpec
    number(spec: WebInputNumberFieldProps): WebFieldSpec
    file(spec: WebFileFieldProps): WebFieldSpec
    date(spec: WebDateTimeFieldProps): WebFieldSpec
    checkbox(spec: WebCheckFieldProps): WebFieldSpec
    radioButton(spec: WebRadioButtonFieldProps): WebFieldSpec
    switch(spec: WebCheckFieldProps): WebFieldSpec
    fieldBreak(spec: WebFieldBreak): WebFieldSpec
    updateSpec(spec: WebDefaultInputFieldPropsBase): void
    updateDefaultValue(name: string, value: FieldValueType): void
    getSpec<T>(name: string): T | undefined
    setSelectOptions(name: string, options: Record<string, string | boolean | number>[]): void
    setSelectOptionsByOptionKey(keyValues: Record<string, Record<string, string | boolean | number>[]>): void
}

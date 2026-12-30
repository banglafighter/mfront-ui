import type { WebFieldAllTypeProps, WebFieldSpec } from "./mui-field-spec.ts"
import type { WebDefaultInputFieldPropsBase } from "./mui-input-common-props.ts"
import type { WebInputFieldProps } from "./mui-input-field-props.ts"

export type InputElementType = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement

export interface RegisteredFieldValidated {
    isValid: boolean
}

export type FieldValueType = string | boolean | number | Array<any> | File[] | File | undefined | null

export interface WebFieldEngineProps {
    registerFields: (fields: (spec: WebFieldSpec) => WebFieldSpec) => WebFieldSpec
    registerRefs: (name: string, element: InputElementType) => void
    setFieldErrors: (errors: Record<string, string>, notify?: boolean) => void
    unregisterRefs: (name: string) => void
    setFieldValue: (name: string, value: FieldValueType, ignoreNull?: boolean, setInputValue?: boolean) => void
    getFieldValue: (name: string, defaultValue?: FieldValueType) => FieldValueType | undefined
    setFieldValues: (data: Record<string, FieldValueType>, ignoreNull?: boolean, setInputValue?: boolean) => void
    getFieldValues: () => Record<string, FieldValueType>
    validateRegisterFields: (notify?: boolean) => RegisteredFieldValidated
    fieldSpecList: () => WebDefaultInputFieldPropsBase[]
    updateInputFieldSpec: (spec: WebInputFieldProps, notify?: boolean) => void
    getSpec: <T, >(name: string) => T | undefined
    version: number
    reload: () => void
    setSelectOptions: (name: string, options: Record<string, string | boolean | number>[], notify?: boolean) => void
    setSelectOptionsByOptionKey: (keyValues: Record<string, Record<string, string | boolean | number>[]>, notify?: boolean) => void
    updateSpec: (specs: Record<string, Partial<WebFieldAllTypeProps>>, notify?: boolean) => void
    setSelectOptionCache: (name: string, value: Record<string, string | boolean | number>[]) => void
    getSelectOptionCache: (name: string) => Record<string, string | boolean | number>[]
    removeValue: (name: string) => void
    resetValue: () => void
    focusField: (name: string, options?: FocusOptions) => void
}

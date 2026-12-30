import type { WebDefaultInputFieldPropsBase } from "./mui-input-common-props.ts"
import type { UIComponentProps } from "mfront-core"

export type RadioButtonGroupVariant = "segmented" | "status" | "cards" | "stacked"
export type RadioButtonGroupSize = "small" | "medium" | "large"

export interface RadioButtonGroupOption {
    label: string
    value: string
    subtitle?: string
    icon?: any
    selectedColor?: string
    disabled?: boolean
}

export type WebRadioButtonFieldProps = WebDefaultInputFieldPropsBase & {
    options: RadioButtonGroupOption[]
    variant?: RadioButtonGroupVariant
    size?: RadioButtonGroupSize
    orientation?: "horizontal" | "vertical"
    fullWidth?: boolean
    selectedColor?: string
} & Omit<UIComponentProps<"input">, "defaultValue" | "size">

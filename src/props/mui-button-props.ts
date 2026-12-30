import type { MUIDefaultProps } from "../common/mui-default-props.ts"
import type { UIComponentProps } from "mfront-core"

export type ButtonVariant = "primary" | "secondary" | "info" | "danger" | "warning" | "success" | "outline" | "link" | "ghost"
export type ButtonSize = "default" | "sm" | "xs" | "lg" | "icon" | "iconSm" | "iconLg" | "iconXs"
export type ButtonType = "button" | "reset" | "submit"
export type ButtonGroupOrientation = "horizontal" | "vertical"

export type WebButtonProps = MUIDefaultProps & {
    variant?: ButtonVariant
    size?: ButtonSize
    type?: ButtonType
} & UIComponentProps<"button">

export type WebButtonGroupProps = MUIDefaultProps & {
    orientation?: ButtonGroupOrientation
} & UIComponentProps<"div">

import type { MUIDefaultProps } from "../common/mui-default-props.ts"
import type { UIComponentProps } from "mfront-core"

export type BadgeVariant = "primary" | "secondary" | "info" | "danger" | "warning" | "success" | "outline" | "link" | "ghost"

export type WebBadgeProps = MUIDefaultProps & {
    variant?: BadgeVariant
    asChild?: boolean
} & UIComponentProps<"span">

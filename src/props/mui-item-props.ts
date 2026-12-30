import type { MUIDefaultProps } from "../common/mui-default-props.ts"
import type { UIComponentProps } from "mfront-core"

export type ItemVariation = "default" | "outline" | "muted"
export type ItemSize = "default" | "sm"
export type ItemMediaVariation = "default" | "icon" | "image"

export type WebItemProps = MUIDefaultProps & {
    variant?: ItemVariation
    size?: ItemSize
} & UIComponentProps<"div">

export type WebItemBodyProps = MUIDefaultProps & UIComponentProps<"div">

export type WebItemTitleProps = MUIDefaultProps & UIComponentProps<"div">

export type WebItemSubTitleProps = MUIDefaultProps & UIComponentProps<"div">

export type WebItemActionProps = MUIDefaultProps & UIComponentProps<"div">

export type WebItemMediaProps = MUIDefaultProps & {
    variant?: ItemMediaVariation
} & UIComponentProps<"div">

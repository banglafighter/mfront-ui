import type { MUIDefaultProps } from "../common/mui-default-props.ts"
import type { UIComponent, UIComponentProps } from "mfront-core"

export type LoaderVariant = "spinner"
export type LoaderSize = "default" | "xs" | "sm" | "md" | "lg" | "xl" | "xxl"
export type LoaderSpeed = .5 | 1 | 2 | 3 | 4 | 5
export type LoaderDirection = "normal" | "reverse" | "alternate"

export type WebLoaderProps = MUIDefaultProps & {
    variant?: LoaderVariant
    size?: LoaderSize
    speed?: LoaderSpeed
    direction?: LoaderDirection
    icon?: UIComponent<any>
} & UIComponentProps<"svg">

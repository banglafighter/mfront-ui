import type { MUIDefaultProps } from "../common/mui-default-props.ts"
import type { UIComponentProps } from "mfront-core"

export type AvatarSize = "default" | "small" | "medium" | "large" | "exLarge"

export type WebImageProps = MUIDefaultProps & {
    src: string
    height?: string
    width?: string
    ratio?: string
    loading?: "lazy" | "eager"
    decoding?: "async" | "sync" | "auto"
    shape?: "circle" | "square" | "rounded"
    avatar?: AvatarSize
    thumb?: "card" | "blog" | "gallery" | "product"
    fallback?: string
    fallbackSrc?: string
    isDirectLoading?: boolean
    alt: string
} & UIComponentProps<"span">

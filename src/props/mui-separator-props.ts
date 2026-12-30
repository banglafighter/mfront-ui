import type { MUIDefaultProps } from "../common/mui-default-props.ts"
import type { UIComponentProps } from "mfront-core"

export type SeperatorOrientation = 'horizontal' | 'vertical'

export type WebSeperatorProps = MUIDefaultProps & {
    orientation?: SeperatorOrientation
} & UIComponentProps<"div">

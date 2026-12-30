import type { UIComponentProps, UINode } from "mfront-core"
import type { InputFramePropsBase } from "./mui-input-common-props.ts"

export type InputFrameOrientation = "vertical" | "horizontal"

export type WebInputFrameProps = InputFramePropsBase & {
    element: (labelKey: string) => UINode
    orientation?: InputFrameOrientation
    isChildFirst?: boolean
} & UIComponentProps<"div">

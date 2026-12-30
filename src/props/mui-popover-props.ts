import type { MUIDefaultProps } from "../common/mui-default-props.ts"
import type { UIComponentProps, UINode } from "mfront-core"

export type PopoverPosition = "start" | "center" | "end"

export type WebPopoverProps = MUIDefaultProps & {
    trigger: UINode
    body: UINode
    title?: UINode
    subTitle?: UINode
    position?: PopoverPosition
} & UIComponentProps<"div">

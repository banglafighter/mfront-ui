import type { MUIDefaultProps } from "../common/mui-default-props.ts"
import type { UIComponentProps, UINode } from "mfront-core"

export type TabSelectionType = "default" | "line"
export type TabOrientation = "horizontal" | "vertical"

export type WebTabItemProps = MUIDefaultProps & {
    labelContent: UINode
    tabId: string
    component: UINode
    isHidden?: boolean
    isDisabled?: boolean
} & UIComponentProps<"div">

export type WebTabProps = MUIDefaultProps & {
    items: WebTabItemProps[]
    selectType?: TabSelectionType
    orientation?: TabOrientation
    defaultTabId?: string
} & UIComponentProps<"div">

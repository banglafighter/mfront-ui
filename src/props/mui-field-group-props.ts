import type { MUIDefaultProps } from "../common/mui-default-props.ts"
import type { UIComponentProps, UINode } from "mfront-core"
import type { WebInputFieldProps } from "./mui-input-field-props.ts"

export type FieldGroupType = "text" | "textarea"
export type FieldGroupItemType = "text" | "node"

export type WebFieldGroupItemProps = MUIDefaultProps & {
    itemType: FieldGroupItemType
    content: UINode
} & UIComponentProps<"div">

export type WebFieldGroupProps = {
    groupType?: FieldGroupType
    startOrTopItems?: Array<unknown>
    endOrBottomItems?: Array<unknown>
    startOrTopItemClassName?: string
    endOrButtonItemClassName?: string
    startItems?: Array<WebFieldGroupItemProps>
    endItems?: Array<WebFieldGroupItemProps>
} & WebInputFieldProps

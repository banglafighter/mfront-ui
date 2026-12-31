import type { MUIDefaultProps } from "../common/mui-default-props.ts"
import type { UIComponentProps, UINode } from "mfront-core"
import type { WebInputFieldProps } from "./mui-input-field-props.ts"

export type FieldGroupType = "text" | "textarea"
export type FieldGroupItemType = "text" | "node"

export type WebFieldGroupItemProps = MUIDefaultProps & {
    itemType: FieldGroupItemType
    content: UINode
} & Omit<UIComponentProps<"div">, "content">

export type WebFieldGroupProps = {
    groupType?: FieldGroupType
    startOrTopItems?: Array<WebFieldGroupItemProps>
    endOrBottomItems?: Array<WebFieldGroupItemProps>
    startOrTopItemClassName?: string
    endOrButtonItemClassName?: string
    startItems?: Array<WebFieldGroupItemProps>
    endItems?: Array<WebFieldGroupItemProps>
} & WebInputFieldProps

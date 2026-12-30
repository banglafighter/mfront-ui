import type { MUIDefaultProps } from "../common/mui-default-props.ts"
import type { UIComponentProps, UINode } from "mfront-core"

export type AccordionSelectionType = "single" | "multiple"

export type WebAccordionItemProps = MUIDefaultProps & {
    accordionId: string
    labelContent: UINode
    component: UINode
    isHidden?: boolean
    isDisabled?: boolean
    componentClassName?: string
    headerClassName?: string
    itemClassName?: string
} & UIComponentProps<"div">

export type WebAccordionProps = MUIDefaultProps & {
    selectType?: AccordionSelectionType
    defaultAccordionId?: string
    items: WebAccordionItemProps[]
} & UIComponentProps<"div">

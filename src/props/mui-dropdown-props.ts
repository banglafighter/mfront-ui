import type { MUIDefaultProps } from "../common/mui-default-props.ts"
import type { UIComponentProps, UINode } from "mfront-core"

export type DropdownPosition = "start" | "center" | "end"
export type DropdownSize = "default" | "small"
export type DropdownSide = "top" | "right" | "bottom" | "left"
export type DropdownItemVariant = "default" | "danger"

export interface DropdownItemBaseProps {
    nameContent: UINode
    shortcut?: string
    actionData?: unknown
    action?: (actionData?: unknown) => void
    variant?: DropdownItemVariant
    isHidden?: boolean
    separator?: boolean
    isRawContent?: boolean
}

export interface DropdownItemProps extends DropdownItemBaseProps {
    nested?: Array<DropdownItemProps>
    group?: Array<DropdownItemProps>
}

export type WebDropdownProps = MUIDefaultProps & {
    trigger: UINode
    items: DropdownItemProps[]
    size?: DropdownSize
    side?: DropdownSide
    position?: DropdownPosition
    onOpenChange?(open: boolean): void
    open?: boolean
    contentClassName?: string
} & UIComponentProps<"div">

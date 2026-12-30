import type { MUIDefaultProps } from "../common/mui-default-props.ts"
import type { UIComponentProps, UINode } from "mfront-core"
import type { ButtonSize, ButtonVariant } from "./mui-button-props.ts"

export type DialogSlideFrom = "right" | "left" | "top" | "bottom"
export type DialogType = "dialog" | "drawer" | "alert"
export type DialogSize = "tiny" | "small" | "medium" | "medium-large" | "large" | "full"

export interface DialogEngineOpenProps {
    title?: UINode
    subTitle?: UINode
    slideFrom?: DialogSlideFrom
    disableBlockClose?: boolean
    dialogSize?: DialogSize
    type?: DialogType
    body?: UINode
    payload?: any
}

export interface DialogEngineConfirmAlertProps {
    title?: UINode
    subTitle?: UINode
    body: UINode
    dialogSize?: DialogSize
    footerActionButtons?: DialogFooterActionButton[]
    payload?: any

    disableCancelButton?: boolean
    confirmCallbackData?: unknown
    confirmButtonLabel?: UINode
    confirmButtonVariant?: ButtonVariant
    confirmButtonAction?: (confirmCallbackData?: unknown) => void
}

export interface DialogProcessor {
    preload?: (payload: any) => Promise<void>
}

export interface DefaultDialogBodyProps extends MUIDefaultProps {
    type?: DialogType
    slideFrom?: DialogSlideFrom
    showCloseButton?: boolean
    dialogSize?: DialogSize
    disableBlockClose?: boolean
}

export interface DialogFooterActionButton {
    variant: ButtonVariant
    label: UINode
    size?: ButtonSize
    data?: unknown
    onClick: (data?: unknown) => void
}

export interface WebDialogEngineProps extends MUIDefaultProps {
    open: (props?: DialogEngineOpenProps) => void
    confirm: (props: DialogEngineConfirmAlertProps) => void
    close: () => void
    isOpen: boolean
    getActionValue: <T>(dataKey: string, defaultData?: T) => T
    registerProcessor: (processor: DialogProcessor) => void
}

export type WebDialogProps = MUIDefaultProps & {
    onOpenChange?(open: boolean): void
    open?: boolean
    modal?: boolean
    defaultOpen?: boolean
} & UIComponentProps<"div">

export type WebDialogHeaderProps = MUIDefaultProps & UIComponentProps<"div">

export type WebDialogFooterProps = MUIDefaultProps & UIComponentProps<"div">

export type WebDialogBodyProps = DefaultDialogBodyProps & UIComponentProps<"div">

export type WebDialogTitleProps = MUIDefaultProps & UIComponentProps<"h2">

export type WebDialogSubTitleProps = MUIDefaultProps & UIComponentProps<"p">

export type WebDialogGeneratorProps = DefaultDialogBodyProps & {
    header?: UINode
    footer?: UINode
    body: UINode
    title?: UINode
    subTitle?: UINode
    footerActionButtons?: DialogFooterActionButton[]
    modal?: boolean
    engine: WebDialogEngineProps
    dialogBodyClassName?: string
    open?: boolean
    onOpenChange?: (open: boolean) => void
} & Omit<UIComponentProps<"div">, "title">

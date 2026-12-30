import type { FlexibleType, MUIDefaultProps } from "../common/mui-default-props.ts"

export type WebToastPosition = "top" | "bottom" | "topRight" | "topLeft" | "bottomRight" | "bottomLeft"
export type WebToastType = "success" | "error" | "info" | "warning"
export type WebToastTheme = 'light' | 'dark' | 'auto'
export type WebToastTransition = 'default' | 'bounce' | 'slide' | 'zoom' | 'flip'

export interface WebToastProps extends MUIDefaultProps {
    autoHide?: boolean
    visibilityTimeMS?: number
    position?: WebToastPosition
    theme?: WebToastTheme
    transition?: WebToastTransition
    pauseOnFocusLoss?: boolean
    pauseOnHover?: boolean
}

export interface WebToastActionProps extends MUIDefaultProps {
    onClose?: (actionData?: FlexibleType) => void
    onAction?: (actionData?: FlexibleType) => void
    actionData?: FlexibleType
    autoHide?: boolean
    visibilityTimeMS?: number
    message: string
    type: WebToastType
    position?: WebToastPosition
    theme?: WebToastTheme
    transition?: WebToastTransition
}

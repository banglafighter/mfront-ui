import type { UIComponentProps, UINode } from "mfront-core"
import type { MUIDefaultProps } from "../common/mui-default-props.ts"

export type SidebarMenuItemSize = "default" | "small" | "large"
export type SidebarMenuItemVariant = "default" | "outline"
export type DefaultSidebarContentState = "expanded" | "collapsed"
export type SidebarSide = "left" | "right"
export type SidebarVariant = "sidebar" | "floating" | "inset"
export type SidebarCollapsible = "offcanvas" | "icon" | "none"

export interface SidebarMenuItemBaseProps {
    menuContent: UINode
    menuContentAttrs?: UIComponentProps<"li">
    menuNext?: UINode
    menuNextShowOnHover?: boolean
    menuNextAttrs?: UIComponentProps<"div">
    actionData?: unknown
    action?: (actionData?: unknown) => void
    variant?: SidebarMenuItemVariant
    size?: SidebarMenuItemSize
    isHidden?: boolean
    separator?: boolean
    navUrl?: string
}

export interface SidebarNestedMenuProps extends SidebarMenuItemBaseProps {
    nested?: SidebarMenuItemBaseProps[]
    collapsible?: boolean
}

export interface SidebarGroupMenuProps {
    labelContent: UINode
    items: SidebarNestedMenuProps[]
}

export interface SidebarMenuItemProps {
    grouped?: SidebarGroupMenuProps
    single?: SidebarNestedMenuProps[]
}

export interface WebSidebarContexProps {
    stateName: DefaultSidebarContentState
    currentOpenState: boolean
    mobileOpenState: boolean
    setMobileOpenState: (open: boolean) => void
    isMobile: boolean
    toggleSidebar: () => void
    sidebarWidth: string
    sidebarWidthMobile: string
    sidebarIconWidth: string
}
export type WebSidebarProviderProps = {
    stateStoreName?: string
    sidebarWidth?: string
    sidebarWidthMobile?: string
    sidebarIconWidth?: string
    sidebarShortcutKey?: string
    defaultState?: DefaultSidebarContentState
    isOpen?: boolean
    onOpenChange?: (open: boolean) => void
} & UIComponentProps<"div">
export type WebSidebarProps = MUIDefaultProps & {
    header?: UINode
    footer?: UINode
    body?: UINode
    menuBefore?: UINode
    menuAfter?: UINode
    menu?: SidebarMenuItemProps[]
    side?: SidebarSide
    collapsible?: SidebarCollapsible
    variant?: SidebarVariant
    headerAttrs?: UIComponentProps<"div">
    footerAttrs?: UIComponentProps<"div">
    bodyAttrs?: UIComponentProps<"div">
} & UIComponentProps<"div">
export type WebSidebarTogglerProps = {
    iconContent?: UINode
    onClick?: () => void
} & UIComponentProps<"div">
export type WebSidebarContentProps = UIComponentProps<"div">

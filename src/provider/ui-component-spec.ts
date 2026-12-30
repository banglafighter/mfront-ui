import type {UIComponent} from "mfront-core"
import type {WebAccordionProps} from "../props/mui-accordion-props.ts"
import type {WebBadgeProps} from "../props/mui-badge-props.ts"
import type {WebButtonProps, WebButtonGroupProps} from "../props/mui-button-props.ts"
import type {WebCalendarProps} from "../props/mui-calendar-props.ts"
import type {WebCameraProps} from "../props/mui-camera-props.ts"
import type {WebCarouselProps} from "../props/mui-carousel-props.ts"
import type {
    WebCardProps,
    WebCardHeaderProps,
    WebCardFooterProps,
    WebCardBodyProps,
    WebCardTitleProps,
    WebCardSubTitleProps,
    WebCardActionProps
} from "../props/mui-card-props.ts"
import type {WebCheckFieldProps} from "../props/mui-check-field-props.ts"
import type {WebDateTimeFieldProps} from "../props/mui-date-time-field-props.ts"
import type {
    WebDialogProps,
    WebDialogHeaderProps,
    WebDialogFooterProps,
    WebDialogBodyProps,
    WebDialogTitleProps,
    WebDialogSubTitleProps,
    WebDialogGeneratorProps
} from "../props/mui-dialog-props.ts"
import type {WebDropdownProps} from "../props/mui-dropdown-props.ts"
import type {WebFieldGeneratorProps} from "../props/mui-field-generator-props.ts"
import type {WebFieldGroupProps} from "../props/mui-field-group-props.ts"
import type {WebFileFieldProps} from "../props/mui-file-field-props.ts"
import type {WebGridProps, WebGridItemProps} from "../props/mui-grid-props.ts"
import type {WebImageProps} from "../props/mui-image-props.ts"
import type {WebInputFieldProps} from "../props/mui-input-field-props.ts"
import type {WebInputFrameProps} from "../props/mui-input-frame-props.ts"
import type {WebInputProps} from "../props/mui-input-props.ts"
import type {
    WebItemProps,
    WebItemBodyProps,
    WebItemTitleProps,
    WebItemSubTitleProps,
    WebItemActionProps,
    WebItemMediaProps
} from "../props/mui-item-props.ts"
import type {WebLoaderProps} from "../props/mui-loader-props.ts"
import type {WebPaginationProps} from "../props/mui-pagination-props.ts"
import type {WebPopoverProps} from "../props/mui-popover-props.ts"
import type {WebRadioButtonFieldProps} from "../props/mui-radio-button-field-props.ts"
import type {WebSelectFieldProps} from "../props/mui-select-field-props.ts"
import type {WebSeperatorProps} from "../props/mui-separator-props.ts"
import type {
    WebSidebarProps,
    WebSidebarContentProps,
    WebSidebarProviderProps,
    WebSidebarTogglerProps
} from "../props/mui-sidebar-props.ts"
import type {WebTabProps} from "../props/mui-tab-props.ts"
import type {
    WebTableProps,
    WebTHeadProps,
    WebTFootProps,
    WebTBodyProps,
    WebTRProps,
    WebTHProps,
    WebTDProps,
    WebTableGeneratorProps
} from "../props/mui-table-props.ts"
import type {WebTextareaProps} from "../props/mui-textarea-props.ts"
import type {WebToastProps} from "../props/mui-toast-props.ts"

export interface UIComponentSpec {
    Accordion: UIComponent<WebAccordionProps>

    ToastBox: UIComponent<WebToastProps>
    Button: UIComponent<WebButtonProps>
    ButtonGroup: UIComponent<WebButtonGroupProps>
    Separator: UIComponent<WebSeperatorProps>
    Loader: UIComponent<WebLoaderProps>
    Badge: UIComponent<WebBadgeProps>

    Card: UIComponent<WebCardProps>
    CardHeader: UIComponent<WebCardHeaderProps>
    CardFooter: UIComponent<WebCardFooterProps>
    CardBody: UIComponent<WebCardBodyProps>
    CardTitle: UIComponent<WebCardTitleProps>
    CardSubTitle: UIComponent<WebCardSubTitleProps>
    CardAction: UIComponent<WebCardActionProps>

    Item: UIComponent<WebItemProps>
    ItemBody: UIComponent<WebItemBodyProps>
    ItemTitle: UIComponent<WebItemTitleProps>
    ItemSubTitle: UIComponent<WebItemSubTitleProps>
    ItemAction: UIComponent<WebItemActionProps>
    ItemMedia: UIComponent<WebItemMediaProps>

    Grid: UIComponent<WebGridProps>
    GridItem: UIComponent<WebGridItemProps>

    InputFrame: UIComponent<WebInputFrameProps>
    InputField: UIComponent<WebInputFieldProps>
    Input: UIComponent<WebInputProps>
    Textarea: UIComponent<WebTextareaProps>
    SelectField: UIComponent<WebSelectFieldProps>
    FileField: UIComponent<WebFileFieldProps>
    CheckField: UIComponent<WebCheckFieldProps>
    RadioButtonField: UIComponent<WebRadioButtonFieldProps>

    FieldGenerator: UIComponent<WebFieldGeneratorProps>
    FieldGroup: UIComponent<WebFieldGroupProps>
    Dropdown: UIComponent<WebDropdownProps>
    Popover: UIComponent<WebPopoverProps>

    Sidebar: UIComponent<WebSidebarProps>
    SidebarContent: UIComponent<WebSidebarContentProps>
    SidebarProvider: UIComponent<WebSidebarProviderProps>
    SidebarToggler: UIComponent<WebSidebarTogglerProps>

    Dialog: UIComponent<WebDialogProps>
    DialogHeader: UIComponent<WebDialogHeaderProps>
    DialogFooter: UIComponent<WebDialogFooterProps>
    DialogBody: UIComponent<WebDialogBodyProps>
    DialogTitle: UIComponent<WebDialogTitleProps>
    DialogSubTitle: UIComponent<WebDialogSubTitleProps>
    DialogGenerator: UIComponent<WebDialogGeneratorProps>

    Image: UIComponent<WebImageProps>
    Tab: UIComponent<WebTabProps>

    Table: UIComponent<WebTableProps>
    THead: UIComponent<WebTHeadProps>
    TFoot: UIComponent<WebTFootProps>
    TBody: UIComponent<WebTBodyProps>
    TR: UIComponent<WebTRProps>
    TH: UIComponent<WebTHProps>
    TD: UIComponent<WebTDProps>
    TableGenerator: UIComponent<WebTableGeneratorProps>
    Pagination: UIComponent<WebPaginationProps>

    Calendar: UIComponent<WebCalendarProps>
    DateTimeField: UIComponent<WebDateTimeFieldProps>
    Camera: UIComponent<WebCameraProps>
    Carousel: UIComponent<WebCarouselProps>
}

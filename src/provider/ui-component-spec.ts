import {UIComponent} from "mmcore";
import {
    WebAccordionProps,
    WebBadgeProps,
    WebButtonGroupProps,
    WebButtonProps, WebCalendarProps,
    WebCameraProps, WebCardActionProps, WebCardBodyProps, WebCardFooterProps, WebCardHeaderProps,
    WebCardProps, WebCardSubTitleProps, WebCardTitleProps, WebCheckFieldProps,
    WebDateTimeFieldProps, WebDialogBodyProps, WebDialogFooterProps,
    WebDialogGeneratorProps,
    WebDialogHeaderProps, WebDialogProps,
    WebDialogSubTitleProps, WebDialogTitleProps, WebDropdownProps, WebFieldGeneratorProps,
    WebFieldGroupProps, WebFileFieldProps, WebGridItemProps, WebGridProps, WebImageProps,
    WebInputFieldProps, WebInputFrameProps,
    WebInputProps, WebItemActionProps, WebItemBodyProps, WebItemMediaProps,
    WebItemMediaPropsBase, WebItemProps, WebItemSubTitleProps, WebItemTitleProps,
    WebLoaderProps, WebPaginationProps, WebPopoverProps, WebRadioButtonFieldProps, WebSelectFieldProps,
    WebSeperatorProps, WebSidebarContentProps, WebSidebarProps, WebSidebarProviderProps,
    WebSidebarTogglerProps, WebTableGeneratorProps, WebTableProps, WebTabProps, WebTBodyProps,
    WebTDProps, WebTextareaProps, WebTFootProps, WebTHeadProps,
    WebTHProps,
    WebToastProps, WebTRProps
} from "mmcore-ui";
import {RadioButtonField} from "../ui/radio-button-field";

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
}
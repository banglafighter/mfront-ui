import type { MUIDefaultProps } from "../common/mui-default-props.ts"
import type { UIComponentProps, UIElement, UINode } from "mfront-core"

export type SortDirection = 'asc' | 'desc'

export type WebTableProps = MUIDefaultProps & {
    wrapperClassName?: string
} & UIComponentProps<"table">
export type WebTHeadProps = MUIDefaultProps & UIComponentProps<"thead">
export type WebTFootProps = MUIDefaultProps & UIComponentProps<"tfoot">
export type WebTBodyProps = MUIDefaultProps & UIComponentProps<"tbody">
export type WebTRProps = MUIDefaultProps & UIComponentProps<"tr">
export type WebTHProps = MUIDefaultProps & UIComponentProps<"th">
export type WebTDProps = MUIDefaultProps & UIComponentProps<"td">

export type WebTableSelectionValue = string | number
export interface WebTableSelectionProps {
    selectionField?: string
    selectedItems?: WebTableSelectionValue[]
    defaultSelectedItems?: WebTableSelectionValue[]
    onSelectionChange?: (items: WebTableSelectionValue[]) => void
    isRowSelectable?: (row: Record<string, any>) => boolean
}

export interface WebTableGeneratorColumnProps extends MUIDefaultProps {
    label?: UINode
    name: string
    sortable?: boolean
    isHidden?: boolean
    customize?: (row: Record<string, any>, dataList: Record<string, any>[], name: string, label?: UINode) => UINode
    columnClassName?: string
}

export type WebTableGeneratorProps = MUIDefaultProps & WebTableSelectionProps & {
    enablePagination?: boolean
    onChangeItemPerPage?: (itemPerPage: number) => void
    onChangePagination?: (pageNumber: number, itemPerPage: number) => void
    itemPerPageOptions?: Record<string, number>[]
    renderRow?: (row: Record<string, any>, dataList: Record<string, any>[], columns: WebTableGeneratorColumnProps[], index: number) => UINode
    isExternalRow?: boolean
    skipRenderedRow?: boolean
    sortAscIcon?: UINode
    sortDescIcon?: UINode
    sortIcon?: UINode
    engine: WebTableEngineProps
    onClickSort?: (sortDirection: SortDirection, columnName: string) => void
    externalRowWrapperClassName?: string
    rowWrapper?: (row: Record<string, UINode>, index: number, children: UIElement) => UINode
} & UIComponentProps<"div">

export interface WebTableEngineProps {
    registerColumns(columns: (columns: WebTableGeneratorColumnProps[]) => WebTableGeneratorColumnProps[]): WebTableGeneratorColumnProps[]
    loadData(data: Record<string, any>[]): void
    dataList: Record<string, any>[]
    getColumns: () => WebTableGeneratorColumnProps[]
    addDynamicColumns: (columns: (columns: Record<string, WebTableGeneratorColumnProps>) => Record<string, WebTableGeneratorColumnProps>) => void
}

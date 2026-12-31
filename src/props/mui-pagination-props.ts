import type { MUIDefaultProps } from "../common/mui-default-props.ts"
import type { UIComponentProps, UINode } from "mfront-core"

export type ItemPerPageOptionsData = Record<string, string | boolean | number> & {
    label: string | number
    value: number
}

export const itemPerPageDefaultOptions: ItemPerPageOptionsData[] = [25, 50, 100, 500].map(value => ({ label: value, value: value }))

export type WebPaginationProps = MUIDefaultProps & {
    totalPage: number
    currentPage: number
    itemPerPage: number
    siblingCount?: number
    onChangePagination?: (pageNumber: number) => void
    onChangeItemPerPage?: (itemPerPage: number) => void
    itemPerPageOptions?: ItemPerPageOptionsData[]
    itemPerPageOptionValue?: number
    nextIcon?: UINode
    previousIcon?: UINode
    ellipsisIcon?: UINode
} & UIComponentProps<"div">

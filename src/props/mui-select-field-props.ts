import type { WebDefaultInputFieldPropsBase } from "./mui-input-common-props.ts"
import type { UIComponentProps, UINode } from "mfront-core"
import type { FieldValueType } from "./mui-field-engine-props.ts"

export type WebSelectFieldProps = WebDefaultInputFieldPropsBase & {
    options: Record<string, string | boolean | number>[]
    labelKey: string
    valueKey: string
    optionKey?: string
    multiple?: boolean
    placeholder?: string
    showClear?: boolean
    isTagMode?: boolean
    isSearchable?: boolean
    customOption?: (item: any, labelKey: string, valueKey: string, options: Record<string, string | boolean | number>[]) => UINode
    emptyOptionContent?: UINode
    createNewItem?: (searchText: string, setNewOptions: (newOptions: Record<string, string | boolean | number>[]) => void) => void
    createTagOptions?: (value: FieldValueType, setNewOptions: (newOptions: Record<string, string | boolean | number>[]) => void) => void
    loadNewItem?: (searchText: string, updateLoader: (isLoading: boolean) => void, setNewOptions: (newOptions: Record<string, string | boolean | number>[]) => void, defaultValue?: any) => void
    loadUrlItem?: (defaultValue?: any) => Promise<Record<string, string | boolean | number>[]>
    searchKeys?: string[]
} & UIComponentProps<"select">

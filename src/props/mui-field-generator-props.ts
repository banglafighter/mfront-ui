import type { UIComponentProps } from "mfront-core"
import type { WebFieldEngineProps } from "./mui-field-engine-props.ts"
import type { DefaultGridItemProps, WebGridPropsBase } from "./mui-grid-props.ts"

export type FieldGeneratorLayout = "grid"

export type WebFieldGeneratorProps = WebGridPropsBase & DefaultGridItemProps & {
    engine: WebFieldEngineProps
    layout?: FieldGeneratorLayout
    extraConfig?: Record<string, any>
    groupName?: string
} & UIComponentProps<"div">

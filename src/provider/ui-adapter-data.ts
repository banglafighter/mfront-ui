import type { UIComponent } from "mfront-core"
import type { UIActionSpec } from "./ui-action-spec.ts"
import type { UIComponentSpec } from "./ui-component-spec.ts"

export interface UIAdapterData {
    component?: Partial<UIComponentSpec>
    action?: Partial<UIActionSpec>
    customComponent?: Record<string, UIComponent<unknown>>
    customAction?: Record<string, (...args: any[]) => any>
}

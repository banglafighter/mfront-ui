import type { UIComponent } from "mfront-core"
import type { UIActionSpec } from "./ui-action-spec.ts"
import type { UIComponentSpec } from "./ui-component-spec.ts"
import type { UIMobileActionSpec } from "./ui-mobile-action-spec.ts"
import type { UIMobileComponentSpec } from "./ui-mobile-component-spec.ts"

export interface UIAdapterData {
    component?: Partial<UIComponentSpec>
    action?: Partial<UIActionSpec>
    mobileComponent?: Partial<UIMobileComponentSpec>
    mobileAction?: Partial<UIMobileActionSpec>
    customComponent?: Record<string, UIComponent<unknown>>
    customAction?: Record<string, (...args: any[]) => any>
}

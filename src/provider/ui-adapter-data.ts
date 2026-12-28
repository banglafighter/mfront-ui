import type { UIComponent } from "mfront"
import type { UIComponentSpec } from "./ui-component-spec.ts"
import type { UIActionSpec } from "./ui-action-spec.ts"

declare module "mfront" {
    interface AppAdapterTypes {
        ui: UIAdapterData
    }
}

type Components = {
    readonly [K in keyof UIComponentSpec]?: UIComponent<UIComponentSpec[K]>
}

type Actions = {
    readonly [K in keyof UIActionSpec]?: UIActionSpec[K] extends (...args: never[]) => unknown ? UIActionSpec[K] : never
}

export interface UIAdapterData {
    readonly component?: Components
    readonly action?: Actions
}

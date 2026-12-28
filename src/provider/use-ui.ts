import { MFrontException, useAppContext, useMFrontAdapter, type UIComponent } from "mfront"
import { useMemo } from "mfront-runtime"
import type { UIAdapterData } from "./ui-adapter-data.ts"
import type { UIComponentSpec } from "./ui-component-spec.ts"
import type { UIActionSpec } from "./ui-action-spec.ts"

declare module "mfront" {
    interface AppUIActions extends UIActionSpec {}
}

function isRegistry(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value)
}

function resolveUI(data: unknown): Required<UIAdapterData> {
    if (data == null) {
        return { component: {}, action: {} }
    }
    if (!isRegistry(data) || (data.component !== undefined && !isRegistry(data.component)) || (data.action !== undefined && !isRegistry(data.action))) {
        throw new MFrontException("setUIAdapter() must return an object with optional component and action maps.")
    }
    return { component: data.component ?? {}, action: data.action ?? {} } as Required<UIAdapterData>
}

export function useUI(): Required<UIAdapterData> {
    const { uiAdapterData } = useMFrontAdapter()
    const actions = useAppContext(state => state.uiAction)
    return useMemo(() => {
        const ui = resolveUI(uiAdapterData)
        return { component: ui.component, action: actions ?? ui.action }
    }, [uiAdapterData, actions])
}

function isImplementation(value: unknown, kind: string) {
    return typeof value === "function" || (kind === "component" && isRegistry(value) && typeof value.$$typeof === "symbol")
}

function requireEntry<T extends object, K extends keyof T>(entries: T, key: K, kind: string): NonNullable<T[K]> {
    const value = entries[key]
    if (!Object.hasOwn(entries, key) || value == null) {
        throw new MFrontException("Missing UI " + kind + " '" + String(key) + "'. Register it in setUIAdapter().")
    }
    if (!isImplementation(value, kind)) {
        throw new MFrontException("Invalid UI " + kind + " '" + String(key) + "' in setUIAdapter().")
    }
    return value
}

export function useUIComponent<K extends keyof UIComponentSpec>(name: K): UIComponent<UIComponentSpec[K]> {
    return requireEntry(useUI().component, name, "component")
}

export function useUIAction<K extends keyof UIActionSpec>(name: K): UIActionSpec[K] {
    return requireEntry(useUI().action, name, "action")
}

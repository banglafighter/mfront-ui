import type { MConfig } from "mfront-core"
import type { UIActionSpec } from "./ui-action-spec.ts"
import type { WebToastActionProps } from "../props/mui-toast-props.ts"

type UIState = { config: MConfig, uiAction?: Partial<UIActionSpec> }

export let getUIState: () => UIState = () => ({ config: {} })

export function registerUIState(getState: () => UIState): void {
    getUIState = getState
}

export function toast(props: WebToastActionProps): void {
    getUIState().uiAction?.toastAction?.(props)
}

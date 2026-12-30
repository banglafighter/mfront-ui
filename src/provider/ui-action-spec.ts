import type { WebToastActionProps } from "../props/mui-toast-props.ts"

export interface UIActionSpec {
    toastAction: (props: WebToastActionProps) => void
}

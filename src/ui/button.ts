import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebButtonProps } from "../props/mui-button-props.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Button(props: WebButtonProps): UIElement {
    const AdapterButton = useUI().component?.Button
    if (AdapterButton) {
        return createElement(AdapterButton, props)
    }
    return UICommonUtil.notImplemented("Button")
}

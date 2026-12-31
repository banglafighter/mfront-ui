import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebToastProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function ToastBox(props: WebToastProps): UIElement {
    const AdapterToastBox = useUI().component?.ToastBox
    if (AdapterToastBox) {
        return createElement(AdapterToastBox, props)
    }
    return UICommonUtil.notImplemented("ToastBox")
}

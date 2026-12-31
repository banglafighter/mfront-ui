import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebTextareaProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Textarea(props: WebTextareaProps): UIElement {
    const AdapterTextarea = useUI().component?.Textarea
    if (AdapterTextarea) {
        return createElement(AdapterTextarea, props)
    }
    return UICommonUtil.notImplemented("Textarea")
}

import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebInputProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Input(props: WebInputProps): UIElement {
    const AdapterInput = useUI().component?.Input
    if (AdapterInput) {
        return createElement(AdapterInput, props)
    }
    return UICommonUtil.notImplemented("Input")
}

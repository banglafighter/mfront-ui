import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebSeperatorProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Separator(props: WebSeperatorProps): UIElement {
    const AdapterSeparator = useUI().component?.Separator
    if (AdapterSeparator) {
        return createElement(AdapterSeparator, props)
    }
    return UICommonUtil.notImplemented("Separator")
}

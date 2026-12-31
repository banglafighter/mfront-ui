import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebTabProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Tab(props: WebTabProps): UIElement {
    const AdapterTab = useUI().component?.Tab
    if (AdapterTab) {
        return createElement(AdapterTab, props)
    }
    return UICommonUtil.notImplemented("Tab")
}

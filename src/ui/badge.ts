import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebBadgeProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Badge(props: WebBadgeProps): UIElement {
    const AdapterBadge = useUI().component?.Badge
    if (AdapterBadge) {
        return createElement(AdapterBadge, props)
    }
    return UICommonUtil.notImplemented("Badge")
}

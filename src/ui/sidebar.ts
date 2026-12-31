import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebSidebarProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Sidebar(props: WebSidebarProps): UIElement {
    const AdapterSidebar = useUI().component?.Sidebar
    if (AdapterSidebar) {
        return createElement(AdapterSidebar, props)
    }
    return UICommonUtil.notImplemented("Sidebar")
}

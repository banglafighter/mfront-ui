import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebSidebarContentProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function SidebarContent(props: WebSidebarContentProps): UIElement {
    const AdapterSidebarContent = useUI().component?.SidebarContent
    if (AdapterSidebarContent) {
        return createElement(AdapterSidebarContent, props)
    }
    return UICommonUtil.notImplemented("SidebarContent")
}

import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebSidebarProviderProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function SidebarProvider(props: WebSidebarProviderProps): UIElement {
    const AdapterSidebarProvider = useUI().component?.SidebarProvider
    if (AdapterSidebarProvider) {
        return createElement(AdapterSidebarProvider, props)
    }
    return UICommonUtil.notImplemented("SidebarProvider")
}

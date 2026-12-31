import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebSidebarTogglerProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function SidebarToggler(props: WebSidebarTogglerProps): UIElement {
    const AdapterSidebarToggler = useUI().component?.SidebarToggler
    if (AdapterSidebarToggler) {
        return createElement(AdapterSidebarToggler, props)
    }
    return UICommonUtil.notImplemented("SidebarToggler")
}

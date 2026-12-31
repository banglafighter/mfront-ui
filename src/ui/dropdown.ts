import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebDropdownProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Dropdown(props: WebDropdownProps): UIElement {
    const AdapterDropdown = useUI().component?.Dropdown
    if (AdapterDropdown) {
        return createElement(AdapterDropdown, props)
    }
    return UICommonUtil.notImplemented("Dropdown")
}

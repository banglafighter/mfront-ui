import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebPopoverProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Popover(props: WebPopoverProps): UIElement {
    const AdapterPopover = useUI().component?.Popover
    if (AdapterPopover) {
        return createElement(AdapterPopover, props)
    }
    return UICommonUtil.notImplemented("Popover")
}

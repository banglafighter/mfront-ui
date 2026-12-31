import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebCalendarProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Calendar(props: WebCalendarProps): UIElement {
    const AdapterCalendar = useUI().component?.Calendar
    if (AdapterCalendar) {
        return createElement(AdapterCalendar, props)
    }
    return UICommonUtil.notImplemented("Calendar")
}

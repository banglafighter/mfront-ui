import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebDateTimeFieldProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function DateTimeField(props: WebDateTimeFieldProps): UIElement {
    const AdapterDateTimeField = useUI().component?.DateTimeField
    if (AdapterDateTimeField) {
        return createElement(AdapterDateTimeField, props)
    }
    return UICommonUtil.notImplemented("DateTimeField")
}

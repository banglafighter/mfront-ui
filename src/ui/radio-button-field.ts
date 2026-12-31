import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebRadioButtonFieldProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function RadioButtonField(props: WebRadioButtonFieldProps): UIElement {
    const AdapterRadioButtonField = useUI().component?.RadioButtonField
    if (AdapterRadioButtonField) {
        return createElement(AdapterRadioButtonField, props)
    }
    return UICommonUtil.notImplemented("RadioButtonField")
}

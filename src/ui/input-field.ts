import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebInputFieldProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function InputField(props: WebInputFieldProps): UIElement {
    const AdapterInputField = useUI().component?.InputField
    if (AdapterInputField) {
        return createElement(AdapterInputField, props)
    }
    return UICommonUtil.notImplemented("InputField")
}

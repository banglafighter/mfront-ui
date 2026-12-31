import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebCheckFieldProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function CheckField(props: WebCheckFieldProps): UIElement {
    const AdapterCheckField = useUI().component?.CheckField
    if (AdapterCheckField) {
        return createElement(AdapterCheckField, props)
    }
    return UICommonUtil.notImplemented("CheckField")
}

import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebFileFieldProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function FileField(props: WebFileFieldProps): UIElement {
    const AdapterFileField = useUI().component?.FileField
    if (AdapterFileField) {
        return createElement(AdapterFileField, props)
    }
    return UICommonUtil.notImplemented("FileField")
}

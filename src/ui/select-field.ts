import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebSelectFieldProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function SelectField(props: WebSelectFieldProps): UIElement {
    const AdapterSelectField = useUI().component?.SelectField
    if (AdapterSelectField) {
        return createElement(AdapterSelectField, props)
    }
    return UICommonUtil.notImplemented("SelectField")
}

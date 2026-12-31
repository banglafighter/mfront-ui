import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebFieldGroupProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function FieldGroup(props: WebFieldGroupProps): UIElement {
    const AdapterFieldGroup = useUI().component?.FieldGroup
    if (AdapterFieldGroup) {
        return createElement(AdapterFieldGroup, props)
    }
    return UICommonUtil.notImplemented("FieldGroup")
}

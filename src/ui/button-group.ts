import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebButtonGroupProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function ButtonGroup(props: WebButtonGroupProps): UIElement {
    const AdapterButtonGroup = useUI().component?.ButtonGroup
    if (AdapterButtonGroup) {
        return createElement(AdapterButtonGroup, props)
    }
    return UICommonUtil.notImplemented("ButtonGroup")
}

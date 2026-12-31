import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebInputFrameProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function InputFrame(props: WebInputFrameProps): UIElement {
    const AdapterInputFrame = useUI().component?.InputFrame
    if (AdapterInputFrame) {
        return createElement(AdapterInputFrame, props)
    }
    return UICommonUtil.notImplemented("InputFrame")
}

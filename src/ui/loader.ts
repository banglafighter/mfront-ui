import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebLoaderProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Loader(props: WebLoaderProps): UIElement {
    const AdapterLoader = useUI().component?.Loader
    if (AdapterLoader) {
        return createElement(AdapterLoader, props)
    }
    return UICommonUtil.notImplemented("Loader")
}

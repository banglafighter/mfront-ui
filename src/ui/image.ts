import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebImageProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Image(props: WebImageProps): UIElement {
    const AdapterImage = useUI().component?.Image
    if (AdapterImage) {
        return createElement(AdapterImage, props)
    }
    return UICommonUtil.notImplemented("Image")
}

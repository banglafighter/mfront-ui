import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebCameraProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Camera(props: WebCameraProps): UIElement {
    const AdapterCamera = useUI().component?.Camera
    if (AdapterCamera) {
        return createElement(AdapterCamera, props)
    }
    return UICommonUtil.notImplemented("Camera")
}

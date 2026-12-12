import {WebCameraProps} from "mmcore-ui";
import {UICommonUtil, useUI} from "mfront-ui";


export function Camera(props: WebCameraProps) {
    const ui = useUI()
    const DaynaCamera = ui.component.Camera
    if (DaynaCamera) {
        return <DaynaCamera {...props} />
    }
    return UICommonUtil.notImplemented("Camera")
}
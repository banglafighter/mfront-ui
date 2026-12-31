import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebDialogProps, WebDialogHeaderProps, WebDialogFooterProps, WebDialogBodyProps, WebDialogTitleProps, WebDialogSubTitleProps, WebDialogGeneratorProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Dialog(props: WebDialogProps): UIElement {
    const AdapterDialog = useUI().component?.Dialog
    if (AdapterDialog) {
        return createElement(AdapterDialog, props)
    }
    return UICommonUtil.notImplemented("Dialog")
}

export function DialogHeader(props: WebDialogHeaderProps): UIElement {
    const AdapterDialogHeader = useUI().component?.DialogHeader
    if (AdapterDialogHeader) {
        return createElement(AdapterDialogHeader, props)
    }
    return UICommonUtil.notImplemented("DialogHeader")
}

export function DialogFooter(props: WebDialogFooterProps): UIElement {
    const AdapterDialogFooter = useUI().component?.DialogFooter
    if (AdapterDialogFooter) {
        return createElement(AdapterDialogFooter, props)
    }
    return UICommonUtil.notImplemented("DialogFooter")
}

export function DialogBody(props: WebDialogBodyProps): UIElement {
    const AdapterDialogBody = useUI().component?.DialogBody
    if (AdapterDialogBody) {
        return createElement(AdapterDialogBody, props)
    }
    return UICommonUtil.notImplemented("DialogBody")
}

export function DialogTitle(props: WebDialogTitleProps): UIElement {
    const AdapterDialogTitle = useUI().component?.DialogTitle
    if (AdapterDialogTitle) {
        return createElement(AdapterDialogTitle, props)
    }
    return UICommonUtil.notImplemented("DialogTitle")
}

export function DialogSubTitle(props: WebDialogSubTitleProps): UIElement {
    const AdapterDialogSubTitle = useUI().component?.DialogSubTitle
    if (AdapterDialogSubTitle) {
        return createElement(AdapterDialogSubTitle, props)
    }
    return UICommonUtil.notImplemented("DialogSubTitle")
}

export function DialogGenerator(props: WebDialogGeneratorProps): UIElement {
    const AdapterDialogGenerator = useUI().component?.DialogGenerator
    if (AdapterDialogGenerator) {
        return createElement(AdapterDialogGenerator, props)
    }
    return UICommonUtil.notImplemented("DialogGenerator")
}

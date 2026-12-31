import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebTableProps, WebTHeadProps, WebTFootProps, WebTBodyProps, WebTRProps, WebTHProps, WebTDProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Table(props: WebTableProps): UIElement {
    const AdapterTable = useUI().component?.Table
    if (AdapterTable) {
        return createElement(AdapterTable, props)
    }
    return UICommonUtil.notImplemented("Table")
}

export function THead(props: WebTHeadProps): UIElement {
    const AdapterTHead = useUI().component?.THead
    if (AdapterTHead) {
        return createElement(AdapterTHead, props)
    }
    return UICommonUtil.notImplemented("THead")
}

export function TFoot(props: WebTFootProps): UIElement {
    const AdapterTFoot = useUI().component?.TFoot
    if (AdapterTFoot) {
        return createElement(AdapterTFoot, props)
    }
    return UICommonUtil.notImplemented("TFoot")
}

export function TBody(props: WebTBodyProps): UIElement {
    const AdapterTBody = useUI().component?.TBody
    if (AdapterTBody) {
        return createElement(AdapterTBody, props)
    }
    return UICommonUtil.notImplemented("TBody")
}

export function TR(props: WebTRProps): UIElement {
    const AdapterTR = useUI().component?.TR
    if (AdapterTR) {
        return createElement(AdapterTR, props)
    }
    return UICommonUtil.notImplemented("TR")
}

export function TH(props: WebTHProps): UIElement {
    const AdapterTH = useUI().component?.TH
    if (AdapterTH) {
        return createElement(AdapterTH, props)
    }
    return UICommonUtil.notImplemented("TH")
}

export function TD(props: WebTDProps): UIElement {
    const AdapterTD = useUI().component?.TD
    if (AdapterTD) {
        return createElement(AdapterTD, props)
    }
    return UICommonUtil.notImplemented("TD")
}

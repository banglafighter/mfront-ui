import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebItemProps, WebItemBodyProps, WebItemTitleProps, WebItemSubTitleProps, WebItemActionProps, WebItemMediaProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Item(props: WebItemProps): UIElement {
    const AdapterItem = useUI().component?.Item
    if (AdapterItem) {
        return createElement(AdapterItem, props)
    }
    return UICommonUtil.notImplemented("Item")
}

export function ItemBody(props: WebItemBodyProps): UIElement {
    const AdapterItemBody = useUI().component?.ItemBody
    if (AdapterItemBody) {
        return createElement(AdapterItemBody, props)
    }
    return UICommonUtil.notImplemented("ItemBody")
}

export function ItemTitle(props: WebItemTitleProps): UIElement {
    const AdapterItemTitle = useUI().component?.ItemTitle
    if (AdapterItemTitle) {
        return createElement(AdapterItemTitle, props)
    }
    return UICommonUtil.notImplemented("ItemTitle")
}

export function ItemSubTitle(props: WebItemSubTitleProps): UIElement {
    const AdapterItemSubTitle = useUI().component?.ItemSubTitle
    if (AdapterItemSubTitle) {
        return createElement(AdapterItemSubTitle, props)
    }
    return UICommonUtil.notImplemented("ItemSubTitle")
}

export function ItemAction(props: WebItemActionProps): UIElement {
    const AdapterItemAction = useUI().component?.ItemAction
    if (AdapterItemAction) {
        return createElement(AdapterItemAction, props)
    }
    return UICommonUtil.notImplemented("ItemAction")
}

export function ItemMedia(props: WebItemMediaProps): UIElement {
    const AdapterItemMedia = useUI().component?.ItemMedia
    if (AdapterItemMedia) {
        return createElement(AdapterItemMedia, props)
    }
    return UICommonUtil.notImplemented("ItemMedia")
}

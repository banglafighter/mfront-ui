import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebCardProps, WebCardHeaderProps, WebCardFooterProps, WebCardBodyProps, WebCardTitleProps, WebCardSubTitleProps, WebCardActionProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Card(props: WebCardProps): UIElement {
    const AdapterCard = useUI().component?.Card
    if (AdapterCard) {
        return createElement(AdapterCard, props)
    }
    return UICommonUtil.notImplemented("Card")
}

export function CardHeader(props: WebCardHeaderProps): UIElement {
    const AdapterCardHeader = useUI().component?.CardHeader
    if (AdapterCardHeader) {
        return createElement(AdapterCardHeader, props)
    }
    return UICommonUtil.notImplemented("CardHeader")
}

export function CardFooter(props: WebCardFooterProps): UIElement {
    const AdapterCardFooter = useUI().component?.CardFooter
    if (AdapterCardFooter) {
        return createElement(AdapterCardFooter, props)
    }
    return UICommonUtil.notImplemented("CardFooter")
}

export function CardBody(props: WebCardBodyProps): UIElement {
    const AdapterCardBody = useUI().component?.CardBody
    if (AdapterCardBody) {
        return createElement(AdapterCardBody, props)
    }
    return UICommonUtil.notImplemented("CardBody")
}

export function CardTitle(props: WebCardTitleProps): UIElement {
    const AdapterCardTitle = useUI().component?.CardTitle
    if (AdapterCardTitle) {
        return createElement(AdapterCardTitle, props)
    }
    return UICommonUtil.notImplemented("CardTitle")
}

export function CardSubTitle(props: WebCardSubTitleProps): UIElement {
    const AdapterCardSubTitle = useUI().component?.CardSubTitle
    if (AdapterCardSubTitle) {
        return createElement(AdapterCardSubTitle, props)
    }
    return UICommonUtil.notImplemented("CardSubTitle")
}

export function CardAction(props: WebCardActionProps): UIElement {
    const AdapterCardAction = useUI().component?.CardAction
    if (AdapterCardAction) {
        return createElement(AdapterCardAction, props)
    }
    return UICommonUtil.notImplemented("CardAction")
}

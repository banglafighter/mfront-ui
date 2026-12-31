import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebAccordionProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Accordion(props: WebAccordionProps): UIElement {
    const AdapterAccordion = useUI().component?.Accordion
    if (AdapterAccordion) {
        return createElement(AdapterAccordion, props)
    }
    return UICommonUtil.notImplemented("Accordion")
}

import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebTableGeneratorProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function TableGenerator(props: WebTableGeneratorProps): UIElement {
    const AdapterTableGenerator = useUI().component?.TableGenerator
    if (AdapterTableGenerator) {
        return createElement(AdapterTableGenerator, props)
    }
    return UICommonUtil.notImplemented("TableGenerator")
}

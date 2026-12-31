import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebFieldGeneratorProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function FieldGenerator(props: WebFieldGeneratorProps): UIElement {
    const AdapterFieldGenerator = useUI().component?.FieldGenerator
    if (AdapterFieldGenerator) {
        return createElement(AdapterFieldGenerator, props)
    }
    return UICommonUtil.notImplemented("FieldGenerator")
}

import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebGridProps, WebGridItemProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Grid(props: WebGridProps): UIElement {
    const AdapterGrid = useUI().component?.Grid
    if (AdapterGrid) {
        return createElement(AdapterGrid, props)
    }
    return UICommonUtil.notImplemented("Grid")
}

export function GridItem(props: WebGridItemProps): UIElement {
    const AdapterGridItem = useUI().component?.GridItem
    if (AdapterGridItem) {
        return createElement(AdapterGridItem, props)
    }
    return UICommonUtil.notImplemented("GridItem")
}

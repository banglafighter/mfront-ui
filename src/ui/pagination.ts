import type { UIElement } from "mfront-core"
import { createElement } from "mfront-runtime"
import { UICommonUtil } from "../common/ui-common-util.ts"
import type { WebPaginationProps } from "../index.ts"
import { useUI } from "../provider/ui-adapter.ts"

export function Pagination(props: WebPaginationProps): UIElement {
    const AdapterPagination = useUI().component?.Pagination
    if (AdapterPagination) {
        return createElement(AdapterPagination, props)
    }
    return UICommonUtil.notImplemented("Pagination")
}

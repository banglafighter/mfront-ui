import type { UIElement } from "mfront-core"
import { createElement, Fragment } from "mfront-runtime"

export const UICommonUtil = {
    notImplemented(name: string, postMessage = "not implemented"): UIElement {
        return createElement(Fragment, null, name, " ", postMessage)
    },
    extractGridItemProps(props: Record<string, unknown>) {
        const gridItemPropsKeys: Array<string> = ["colSpan", "rowSpan", "colStart", "colEnd", "rowStart", "rowEnd", "colSpanMob", "colSpanTab", "colSpanLarge", "rowSpanMob", "rowSpanTab", "rowSpanLarge", "colStartMob", "colStartTab", "colStartLarge", "colEndMob", "colEndTab", "colEndLarge", "rowStartMob", "rowStartTab", "rowStartLarge", "rowEndMob", "rowEndTab", "rowEndLarge", "aux"]
        const gridItemProps: Record<string, unknown> = {}
        const otherProps: Record<string, unknown> = {}

        Object.entries(props).forEach(([k, v]) => {
            if (gridItemPropsKeys.includes(k)) {
                gridItemProps[k] = v
            } else {
                otherProps[k] = v
            }
        })

        return {
            gridItemProps,
            otherProps
        }
    },
    extractGridProps(props: Record<string, unknown>) {
        const gridPropsKeys: Array<string> = ["cols", "rows", "flow", "gap", "colGap", "rowGap", "colsMob", "colsTab", "colsLarge", "rowsMob", "rowsTab", "rowsLarge", "gapMob", "gapTab", "aux"]
        const gridProps: Record<string, unknown> = {}
        const otherProps: Record<string, unknown> = {}

        Object.entries(props).forEach(([k, v]) => {
            if (gridPropsKeys.includes(k)) {
                gridProps[k] = v
            } else {
                otherProps[k] = v
            }
        })

        return {
            gridProps,
            otherProps
        }
    }
}

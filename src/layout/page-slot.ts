import { createElement, Suspense, type ReactNode, type ReactElement } from "mfront-runtime"
import { Outlet } from "mfront-runtime/browser"

export interface PageSlotProps {
    fallback?: ReactNode
}

export function PageSlot({ fallback }: PageSlotProps): ReactElement {
    const view = createElement(Outlet)
    if (fallback === undefined) {
        return view
    }
    return createElement(Suspense, { fallback }, view)
}

import { useCallback, useContext, useLayoutEffect, useRef } from "mfront-runtime"
import { PageTitleContext, useLocation } from "mfront-runtime/browser"

export function usePageTitle(title?: string | null) {
    const update = useContext(PageTitleContext)
    const { key } = useLocation()
    const active = useRef<string | null>(null)
    if (!update) {
        throw new Error("usePageTitle requires MFront.boot()")
    }

    useLayoutEffect(() => {
        active.current = key
        update(title?.trim() || undefined)
        return () => {
            active.current = null
            update(undefined)
        }
    }, [key, title, update])

    const setPageTitle = useCallback((value?: string | null) => {
        if (active.current === key) {
            update(value?.trim() || undefined)
        }
    }, [key, update])

    return { setPageTitle }
}

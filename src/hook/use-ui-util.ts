import { useEffect, useState } from "mfront-runtime"
import { getUIState } from "../provider/ui-state.ts"

export type ResponsiveView = "mobile" | "tablet" | "desktop"

interface UIUtilActions {
    isMobile: boolean
    isTablet: boolean
    isDesktop: boolean
    view: ResponsiveView
}

export default function useUIUtil(): UIUtilActions {
    const {config} = getUIState()

    const mobileBreakpoint = config.mobileBreakpoint ?? 768
    const desktopBreakpoint = config.desktopBreakpoint ?? 1024

    const getView = (): ResponsiveView => {
        if (typeof window === "undefined") return "desktop"
        if (window.innerWidth >= desktopBreakpoint) return "desktop"
        if (window.innerWidth >= mobileBreakpoint) return "tablet"
        return "mobile"
    }

    const [view, setView] = useState<ResponsiveView>(getView)

    useEffect(() => {
        const mobileMedia = window.matchMedia(`(min-width: ${mobileBreakpoint}px)`)
        const desktopMedia = window.matchMedia(`(min-width: ${desktopBreakpoint}px)`)

        const onChange = () => setView(getView())

        mobileMedia.addEventListener("change", onChange)
        desktopMedia.addEventListener("change", onChange)

        onChange()

        return () => {
            mobileMedia.removeEventListener("change", onChange)
            desktopMedia.removeEventListener("change", onChange)
        }
    }, [mobileBreakpoint, desktopBreakpoint])

    return {
        isMobile: view === "mobile",
        isTablet: view === "tablet",
        isDesktop: view === "desktop",
        view,
    }
}

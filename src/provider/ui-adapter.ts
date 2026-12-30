import { MFrontException } from "mfront-core"
import { createContext, useContext, type HTTPClient } from "mfront-runtime"
import type { UIAdapterData } from "./ui-adapter-data.ts"

export interface MFrontAdapterData {
    uiAdapterData: UIAdapterData
    httpClient: HTTPClient
}

export const MFrontAdapterContext = createContext<MFrontAdapterData | null>(null)

export function useUI(): UIAdapterData {
    const adapter = useContext(MFrontAdapterContext)
    if (!adapter) {
        throw new MFrontException("Wrap the component in MFrontAdapterProvider before using useUI().")
    }
    return adapter.uiAdapterData
}

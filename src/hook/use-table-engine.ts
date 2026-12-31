import type {WebTableEngineProps, WebTableGeneratorColumnProps} from "../index.ts"
import { useRef, useState } from "mfront-runtime"
import { type UINode } from "mfront-core"

export default function useTableEngine(): WebTableEngineProps {
    const isInitColumns = useRef<boolean>(false);
    const [dataList, setDataList] = useState<Record<string, UINode>[]>([]);
    const columnsStore = useRef<WebTableGeneratorColumnProps[]>([]);
    const dynamicColumns = useRef<Record<string, WebTableGeneratorColumnProps>>({});

    const registerColumns = (columns: (columns: WebTableGeneratorColumnProps[]) => WebTableGeneratorColumnProps[]): WebTableGeneratorColumnProps[] => {
        if (!isInitColumns.current) {
            isInitColumns.current = true;
            columnsStore.current = columns([]);
        }
        return columnsStore.current
    }

    const loadData = (data: Record<string, UINode>[]) => {
        setDataList(data)
    }

    const addDynamicColumns = (columns: (columns: Record<string, WebTableGeneratorColumnProps>) => Record<string, WebTableGeneratorColumnProps>): void => {
        dynamicColumns.current = columns(dynamicColumns.current)
    }

    const getColumns = (): WebTableGeneratorColumnProps[] => {
        return [...columnsStore.current, ...Object.values(dynamicColumns.current)]
    }

    return {
        registerColumns,
        dataList,
        loadData,
        getColumns,
        addDynamicColumns
    }
}

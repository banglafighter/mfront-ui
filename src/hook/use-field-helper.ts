import { type ChangeEvent, type RefObject, useEffect, useRef } from "mfront-runtime"
import type {FieldValueType, InputElementType, WebFieldEngineProps} from "../index.ts"

interface FieldHelper<T extends InputElementType> {
    fieldRef: RefObject<T | null>
    handleChange: (event: ChangeEvent<T>, ignoreNull?: boolean, setInputValue?: boolean) => void
    setFieldValue: (name: string, value: FieldValueType, event?: ChangeEvent<T>, ignoreNull?: boolean, setInputValue?: boolean) => void
}

interface FieldHelperProps<T extends InputElementType> {
    name: string
    defaultValue?: FieldValueType
    engine?: WebFieldEngineProps
    onChange?: (event: ChangeEvent<T>) => void
}

export default function useFieldHelper<T extends InputElementType>({ name, defaultValue, engine, onChange}: FieldHelperProps<T>): FieldHelper<T> {
    const fieldRef = useRef<T>(null)

    useEffect(() => {
        if (fieldRef.current) {
            engine?.registerRefs(name, fieldRef.current)
        }
        return () => engine?.unregisterRefs(name)
    }, [])

    useEffect(() => {
        if (defaultValue !== undefined) {
            if (engine) {
                engine?.setFieldValue(name, defaultValue, false, true)
            } else if (fieldRef.current) {
                fieldRef.current.value = defaultValue as any
            }
        }
    }, [defaultValue])

    const handleChange = (event: ChangeEvent<T>, ignoreNull: boolean = true, setInputValue: boolean = false) => {
        engine?.setFieldValue(name, event.target.value, ignoreNull, setInputValue)
        if (onChange) {
            onChange(event)
        }
    }

    const setFieldValue = (name: string, value: FieldValueType, event?: ChangeEvent<T>, ignoreNull: boolean = true, setInputValue: boolean = false) => {
        engine?.setFieldValue(name, value, ignoreNull, setInputValue)
        if (onChange && event) {
            onChange(event)
        }
    }

    return {
        fieldRef,
        setFieldValue,
        handleChange
    }
}

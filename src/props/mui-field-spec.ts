import type { AllInputType, InputPropsBase, WebDefaultInputFieldPropsBase } from "./mui-input-common-props.ts"
import type { FieldGroupType, WebFieldGroupProps } from "./mui-field-group-props.ts"
import type { WebSelectFieldProps } from "./mui-select-field-props.ts"
import type { FieldValueType } from "./mui-field-engine-props.ts"
import type { WebFileFieldProps } from "./mui-file-field-props.ts"
import type { WebDateTimeFieldProps } from "./mui-date-time-field-props.ts"
import type { WebCheckFieldProps } from "./mui-check-field-props.ts"
import type { WebInputNumberFieldProps } from "./mui-input-field-props.ts"
import type { UINode } from "mfront-core"
import type { WebGridItemPropsBase } from "./mui-grid-props.ts"
import type { WebRadioButtonFieldProps } from "./mui-radio-button-field-props.ts"

export interface WebFieldBreak extends InputPropsBase, WebGridItemPropsBase {
    specType?: AllInputType | "break"
    groupType?: FieldGroupType
    content: UINode
}

export type WebFieldAllTypeProps =
    | WebDefaultInputFieldPropsBase
    | WebFieldGroupProps
    | WebSelectFieldProps
    | WebInputNumberFieldProps
    | WebFileFieldProps
    | WebDateTimeFieldProps
    | WebCheckFieldProps
    | WebFieldBreak

export class WebFieldSpec {
    private allSpec: Map<string, WebFieldAllTypeProps> = new Map<string, WebDefaultInputFieldPropsBase>()
    private selectNameAndOptionKey: Map<string, string> = new Map<string, string>()

    public getSpecList(): WebFieldAllTypeProps [] {
        return Array.from(this.allSpec.values())
    }

    public text(spec: WebFieldGroupProps): WebFieldSpec {
        spec.specType = "text"
        spec.groupType = "text"
        spec.type = "text"
        this.allSpec.set(spec.name, spec)
        return this
    }

    public email(spec: WebFieldGroupProps): WebFieldSpec {
        spec.specType = "text"
        spec.groupType = "text"
        spec.type = "email"
        this.allSpec.set(spec.name, spec)
        return this
    }

    public time(spec: WebFieldGroupProps): WebFieldSpec {
        spec.specType = "text"
        spec.groupType = "text"
        spec.type = "time"
        this.allSpec.set(spec.name, spec)
        return this
    }

    public password(spec: WebFieldGroupProps): WebFieldSpec {
        spec.specType = "password"
        spec.groupType = "text"
        spec.type = "password"
        this.allSpec.set(spec.name, spec)
        return this
    }

    public textarea(spec: WebFieldGroupProps): WebFieldSpec {
        spec.specType = "textarea"
        spec.groupType = "textarea"
        this.allSpec.set(spec.name, spec)
        return this
    }

    public select(spec: WebSelectFieldProps): WebFieldSpec {
        spec.specType = "select"
        if (spec.optionKey) {
            this.selectNameAndOptionKey.set(spec.name, spec.optionKey)
        }
        this.allSpec.set(spec.name, spec)
        return this
    }

    public number(spec: WebInputNumberFieldProps): WebFieldSpec {
        spec.specType = "text"
        spec.type = "number"
        this.allSpec.set(spec.name, spec)
        return this
    }

    public file(spec: WebFileFieldProps): WebFieldSpec {
        spec.specType = "file"
        spec.type = "file"
        this.allSpec.set(spec.name, spec)
        return this
    }

    public date(spec: WebDateTimeFieldProps): WebFieldSpec {
        spec.specType = "date"
        spec.type = "text"
        this.allSpec.set(spec.name, spec)
        return this
    }

    public checkbox(spec: WebCheckFieldProps): WebFieldSpec {
        spec.specType = "checkbox"
        spec.type = "checkbox"
        this.allSpec.set(spec.name, spec)
        return this
    }

    public radioButton(spec: WebRadioButtonFieldProps): WebFieldSpec {
        spec.specType = "radioButton"
        spec.type = "text"
        this.allSpec.set(spec.name, spec)
        return this
    }

    public switch(spec: WebCheckFieldProps): WebFieldSpec {
        spec.specType = "checkbox"
        spec.type = "switch"
        this.allSpec.set(spec.name, spec)
        return this
    }

    public fieldBreak(spec: WebFieldBreak): WebFieldSpec {
        spec.specType = "break"
        this.allSpec.set(spec.name, spec)
        return this
    }

    public updateSpec(spec: WebDefaultInputFieldPropsBase) {
        if (spec && this.allSpec.has(spec.name)) {
            const oldSpec = this.allSpec.get(spec.name)!
            const newSpec = {...oldSpec, ...spec}
            this.allSpec.set(spec.name, newSpec)
        }
    }

    public updateDefaultValue(name: string, value: FieldValueType) {
        const spec = this.allSpec.get(name)
        if (!spec) {
            return
        } else {
            this.allSpec.set(name, {...spec, defaultValue: value})
        }
    }

    public getSpec<T>(name: string): T | undefined {
        return this.allSpec.get(name) as T | undefined
    }

    public setSelectOptions(name: string, options: Record<string, string | boolean | number>[]) {
        const spec: WebSelectFieldProps | undefined = this.getSpec<WebSelectFieldProps>(name)
        if (spec && "options" in spec) {
            spec.options = options
            this.updateSpec(spec)
        }
    }

    public setSelectOptionsByOptionKey(keyValues: Record<string, Record<string, string | boolean | number>[]>) {
        if (!keyValues) {
            return
        }
        for (const [selectName, optionKey] of this.selectNameAndOptionKey.entries()) {
            if (Object.hasOwn(keyValues, optionKey)) {
                this.setSelectOptions(selectName, keyValues[optionKey])
            }
        }
    }

}

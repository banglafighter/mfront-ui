import type { CalendarMonthYearSelection } from "./mui-calendar-props.ts"
import type { UIComponentProps } from "mfront-core"
import type { WebDefaultInputFieldPropsBase } from "./mui-input-common-props.ts"
import type { PopoverPosition } from "./mui-popover-props.ts"

export type DateInputType = "single" | "range"

export type WebDateTimeFieldProps = WebDefaultInputFieldPropsBase & {
    valueFormat?: string
    displayFormat?: string
    monthYearSelection?: CalendarMonthYearSelection
    position?: PopoverPosition
    dateInputType?: DateInputType
    showTimePicker?: boolean
} & UIComponentProps<"input">

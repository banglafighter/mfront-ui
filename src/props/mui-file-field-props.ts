import type { WebDefaultInputFieldPropsBase } from "./mui-input-common-props.ts"
import type { UIComponentProps, UIElement, UINode } from "mfront-core"

export enum FileMimeTypes {
    Image = "image/",
    Video = "video/",
    Audio = "audio/",
    Text = "text/",
    Application = "application/",
    Font = "font/"
}

export interface FileFieldAcceptFile {
    [key: string]: readonly string[]
}

export type WebFileFieldProps = WebDefaultInputFieldPropsBase & {
    minSize?: number // Bytes
    maxSize?: number // Bytes
    maxFiles?: number
    multiple?: boolean
    mimeType?: FileMimeTypes
    acceptFileExtensions?: string[] // ["jpg", "png", "jpeg"]
    centerContent?: UINode
    preview?: (multiple: boolean, isFile: boolean, files: File | File[] | string | string[], relativeUrl?: string) => UINode | UIElement
    relativeUrl?: string
} & UIComponentProps<"input">

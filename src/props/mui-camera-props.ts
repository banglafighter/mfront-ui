export interface WebCameraProps {
    width?: number
    height?: number
    quality?: number
    fileName?: string
    className?: string
    preferredCamera?: string
    autoStart?: boolean
    mirrorPreview?: boolean
    disabled?: boolean

    showHeader?: boolean
    showFooter?: boolean
    showInstructions?: boolean
    showPhotoInformation?: boolean

    title?: string
    subtitle?: string
    cropSubtitle?: string
    previewSubtitle?: string
    confirmedSubtitle?: string
    instructions?: string

    onCapture: (file: File) => void | Promise<void>
    onCancel?: () => void
    onError?: (error: Error) => void
}

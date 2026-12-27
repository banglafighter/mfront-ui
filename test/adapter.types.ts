import { DefaultAdapter, type UIComponent } from "mfront"
import { useUI, useUIAction, useUIComponent, type UIAdapterData } from "mfront-ui"

declare module "mfront-ui" {
    interface UIComponentSpec {
        TestLabel: { text: string }
        OtherLabel: { count: number }
    }

    interface UIActionSpec {
        testNotify: (message: string) => number
    }
}

class TestAdapter extends DefaultAdapter<UIAdapterData> {
    override setUIAdapter(): UIAdapterData {
        return { component: { TestLabel: props => props.text } }
    }
}

function checkTypes() {
    const label: UIComponent<{ text: string }> = useUIComponent("TestLabel")
    const notify = useUIAction("testNotify")
    const result: number = notify("Saved")
    const optional: number | undefined = useUI().action.testNotify?.("OK")
    // @ts-expect-error The action requires a string.
    notify(1)
    // @ts-expect-error Unknown component names must fail type checking.
    useUIComponent("MissingLabel")
    // @ts-expect-error Implementations must accept the registered props.
    const wrong: UIAdapterData = { component: { TestLabel: (props: { count: number }) => null } }
    // @ts-expect-error An action must match its declared return type.
    const invalid: UIAdapterData = { action: { testNotify: () => false } }
}

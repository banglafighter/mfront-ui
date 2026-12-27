# MFront UI

## Optional UI adapter

Use `MFront.boot()` with the default `DefaultAdapter` for a page that uses native HTML.
No UI kit is required. The hooks below read the nearest MFront adapter provider.

Declare custom component props and action signatures in the application. Register
only the implementations the application uses.

```ts
import { DefaultAdapter } from "mfront"
import StatusLabel from "./status-label"
import type { UIAdapterData } from "mfront-ui"

declare module "mfront-ui" {
    interface UIComponentSpec {
        StatusLabel: { text: string }
    }

    interface UIActionSpec {
        notify: (message: string) => void
    }
}

class AppAdapter extends DefaultAdapter<UIAdapterData> {
    override setUIAdapter(): UIAdapterData {
        return {
            component: { StatusLabel },
            action: { notify: message => console.info(message) },
        }
    }
}
```

Register `new AppAdapter()` in the application registry.
Use `useUI()` for optional entries. A missing adapter returns empty maps inside
the application provider.

```tsx
import { useUI } from "mfront-ui"

function Status({ text }: { text: string }) {
    const ui = useUI()
    const Label = ui.component.StatusLabel
    return Label ? <Label text={text} /> : <span>{text}</span>
}
```

When an entry is required, call `useUIComponent("StatusLabel")` or
`useUIAction("notify")` at the top of the view. Both hooks throw a named
registration error for a missing implementation. Call the returned action
from an event handler. Each application owns its registrations.

## Browser title

Use one title hook per page. When the title comes from fetched data, pass it directly.

```tsx
import { usePageTitle } from "mfront-ui"

function StudentPage({ name }: { name?: string }) {
    usePageTitle(name)
    return <h1>{name}</h1>
}
```

For event-driven updates, call the setter in a callback.

```tsx
function Editor() {
    const { setPageTitle } = usePageTitle()
    return <input onChange={event => setPageTitle(event.target.value)} />
}
```

Call `setPageTitle()` to clear the override. Blank values also clear it.
The fallback order is route title, application default title, then original HTML title.
Navigation clears manual overrides. The declarative form follows the supplied value.

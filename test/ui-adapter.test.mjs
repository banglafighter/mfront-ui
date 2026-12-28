import assert from "node:assert/strict"
import { test } from "node:test"
import { renderToStaticMarkup } from "react-dom/server"
import { createElement, DefaultAdapter, MFrontAdapterProvider, registerAdapter } from "mfront"
import { useUI, useUIAction, useUIComponent } from "mfront-ui"

function provide(data, child) {
    class Adapter extends DefaultAdapter {
        setUIAdapter() {
            return data
        }
    }
    const adapter = registerAdapter({ adapter: new Adapter() })
    return createElement(MFrontAdapterProvider, { adapter }, child)
}

function render(data, probe) {
    return renderToStaticMarkup(provide(data, createElement(probe)))
}

test("action updates from services reach UI hooks and preserve other actions", () => {
    class Adapter extends DefaultAdapter {
        setUIAdapter() { return { action: { label: () => "old", count: () => 2 } } }
    }
    const adapter = registerAdapter({ adapter: new Adapter() })
    adapter.context.get().setUiAction({ label: () => "new" })
    const probe = () => useUIAction("label")() + useUIAction("count")()
    assert.equal(renderToStaticMarkup(createElement(MFrontAdapterProvider, { adapter }, createElement(probe))), "new2")
})

test("a regular app needs no UI implementation", () => {
    assert.equal(render(undefined, () => {
        assert.deepEqual(useUI(), { component: {}, action: {} })
        return "ready"
    }), "ready")
})

test("partial registrations resolve only requested entries", () => {
    const label = () => null
    assert.equal(render({ component: { Label: label } }, () => {
        assert.equal(useUIComponent("Label"), label)
        assert.equal(useUI().action.notify, undefined)
        return "ready"
    }), "ready")
})

test("actions follow the nearest application without leaking to siblings", () => {
    const probe = () => useUIAction("name")()
    const inner = provide({ action: { name: () => "B" } }, createElement(probe))
    const children = createElement("div", null, createElement(probe), inner, createElement(probe))
    assert.equal(renderToStaticMarkup(provide({ action: { name: () => "A" } }, children)), "<div>ABA</div>")
})

test("missing and invalid registrations produce meaningful errors", () => {
    assert.throws(() => render(undefined, () => useUIComponent("Label")), /Missing UI component 'Label'/)
    assert.throws(() => render({}, () => useUIAction("notify")), /Missing UI action 'notify'/)
    assert.throws(() => render({}, () => useUIAction("toString")), /Missing UI action/)
    assert.throws(() => render({ action: [] }, useUI), /setUIAdapter/)
    assert.throws(() => render({ action: { notify: true } }, () => useUIAction("notify")), /Invalid UI action/)
    assert.throws(() => render({ component: { Label: 123 } }, () => useUIComponent("Label")), /Invalid UI component/)
    assert.throws(() => renderToStaticMarkup(createElement(useUI)), /MFrontAdapterProvider/)
})

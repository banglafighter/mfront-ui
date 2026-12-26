import assert from "node:assert/strict"
import { test } from "node:test"
import { Suspense } from "mfront-runtime"
import { Outlet } from "mfront-runtime/browser"
import { loadPage, PageSlot } from "mfront-ui"

test("the layout can inherit the app fallback or provide its own", () => {
    assert.equal(PageSlot({}).type, Outlet)
    const slot = PageSlot({ fallback: "Loading" })
    assert.equal(slot.type, Suspense)
    assert.equal(slot.props.fallback, "Loading")
    assert.equal(slot.props.children.type, Outlet)
})

test("registering a lazy view does not start its import", () => {
    let called = false
    loadPage(async () => {
        called = true
        return { default: () => null }
    })
    assert.equal(called, false)
})

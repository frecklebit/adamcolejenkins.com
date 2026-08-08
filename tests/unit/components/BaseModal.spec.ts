import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { h, nextTick } from 'vue'
import BaseModal from '@/components/BaseModal.vue'

describe('BaseModal', () => {
  beforeEach(() => {
    document.body.innerHTML = '<div id="app"></div>'
  })
  afterEach(() => {
    document.body.innerHTML = ''
  })

  function factory(open: boolean) {
    return mount(BaseModal, {
      attachTo: document.body,
      props: { open, labelledby: 'dlg-title' },
      slots: {
        default: () => [
          h('h2', { id: 'dlg-title' }, 'Title'),
          h('button', 'First'),
          h('button', 'Last'),
        ],
      },
    })
  }

  it('renders nothing when closed', () => {
    factory(false)
    expect(document.querySelector('[role="dialog"]')).toBeNull()
  })

  it('renders an accessible dialog and moves focus inside when opened', async () => {
    const wrapper = factory(false)
    await wrapper.setProps({ open: true })
    await nextTick()
    const dialog = document.querySelector('[role="dialog"]')!
    expect(dialog.getAttribute('aria-modal')).toBe('true')
    expect(dialog.getAttribute('aria-labelledby')).toBe('dlg-title')
    expect(document.getElementById('app')!.hasAttribute('inert')).toBe(true)
    expect(dialog.contains(document.activeElement)).toBe(true)
  })

  it('emits close on Escape and on overlay click', async () => {
    const wrapper = factory(true)
    await nextTick()
    // The dialog is teleported to <body>, so operate on the real DOM nodes.
    const overlay = document.querySelector('.modal-overlay') as HTMLElement
    const modal = document.querySelector('.modal') as HTMLElement
    modal.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    overlay.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await nextTick()
    expect(wrapper.emitted('close')?.length).toBeGreaterThanOrEqual(2)
  })

  it('traps Tab focus within the dialog (wraps both directions)', async () => {
    factory(true)
    await nextTick()
    const modal = document.querySelector('.modal') as HTMLElement
    const buttons = Array.from(modal.querySelectorAll('button'))
    const first = buttons[0]
    const last = buttons[buttons.length - 1]

    // Tab from the last focusable wraps to the first.
    last.focus()
    modal.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }))
    expect(document.activeElement).toBe(first)

    // Shift+Tab from the first focusable wraps to the last.
    first.focus()
    modal.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true }))
    expect(document.activeElement).toBe(last)
  })

  it('restores background and focus when closed', async () => {
    const trigger = document.createElement('button')
    document.body.appendChild(trigger)
    trigger.focus()

    const wrapper = factory(false)
    await wrapper.setProps({ open: true })
    await nextTick()
    await wrapper.setProps({ open: false })
    await nextTick()

    expect(document.getElementById('app')!.hasAttribute('inert')).toBe(false)
    expect(document.body.style.overflow).toBe('')
    expect(document.activeElement).toBe(trigger)
  })
})

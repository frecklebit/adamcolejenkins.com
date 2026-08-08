import { describe, it, expect, vi, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import ResumeModal from '@/components/ResumeModal.vue'

describe('ResumeModal', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('renders the resume with print and close controls when open', async () => {
    const wrapper = mount(ResumeModal, { attachTo: document.body, props: { open: true } })
    await nextTick()
    expect(document.querySelector('#resume-title')).not.toBeNull()
    expect(document.querySelector('[aria-label="Print resume"]')).not.toBeNull()
    expect(document.querySelector('[aria-label="Close resume"]')).not.toBeNull()
    wrapper.unmount()
  })

  it('calls window.print and emits close from the toolbar', async () => {
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {})
    const wrapper = mount(ResumeModal, { attachTo: document.body, props: { open: true } })
    await nextTick()
    ;(document.querySelector('[aria-label="Print resume"]') as HTMLButtonElement).click()
    expect(printSpy).toHaveBeenCalledOnce()
    ;(document.querySelector('[aria-label="Close resume"]') as HTMLButtonElement).click()
    expect(wrapper.emitted('close')?.length).toBeGreaterThanOrEqual(1)
    wrapper.unmount()
  })
})

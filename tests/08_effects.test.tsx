import { render } from '@testing-library/react'
import { TitleSetter } from '../src/08_effects'

it('sets document.title and restores on unmount', () => {
  document.title = 'before'
  const view = render(<TitleSetter title="kata" />)
  expect(document.title).toBe('kata')
  view.unmount()
  expect(document.title).toBe('before')
})

import { render } from '@testing-library/react'
import { PageHead } from '../src/27_document_metadata'

it('hoists <title> and <meta description> to <head>', () => {
  render(<PageHead title="Kata 27" description="hoisted" />)
  expect(document.title).toBe('Kata 27')
  const meta = document.head.querySelector('meta[name="description"]')
  expect(meta).not.toBeNull()
  expect(meta?.getAttribute('content')).toBe('hoisted')
})

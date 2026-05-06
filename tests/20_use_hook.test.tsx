import { Suspense } from 'react'
import { render, screen } from '@testing-library/react'
import { AsyncMessage, Flagged, FlagContext } from '../src/20_use_hook'

it('use(promise) unwraps inside Suspense', async () => {
  const promise = Promise.resolve('hello from promise')
  render(
    <Suspense fallback={<p>loading…</p>}>
      <AsyncMessage promise={promise} />
    </Suspense>
  )
  expect(screen.getByText('loading…')).toBeInTheDocument()
  expect(await screen.findByText('hello from promise')).toBeInTheDocument()
})

it('use(context) called only when needed', () => {
  const { rerender } = render(
    <FlagContext value={true}>
      <Flagged showFlag={false} />
    </FlagContext>
  )
  expect(screen.getByText('hidden')).toBeInTheDocument()
  rerender(
    <FlagContext value={true}>
      <Flagged showFlag={true} />
    </FlagContext>
  )
  expect(screen.getByText('flag: on')).toBeInTheDocument()
})

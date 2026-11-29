import { Suspense } from 'react'
import { render, screen } from '@testing-library/react'
import { AsyncMessage, Flagged, FlagContext } from '../src/20_use_hook'

it('use(promise) unwraps inside Suspense', async () => {
  const promise = Promise.resolve('hello from promise')
  const { container } = render(
    <Suspense fallback={<p>loading…</p>}>
      <AsyncMessage promise={promise} />
    </Suspense>
  )

  expect(container).toMatchInlineSnapshot(`
    <div>
      <p>
        loading…
      </p>
    </div>
  `)

  await screen.findByText('hello from promise')

  expect(container).toMatchInlineSnapshot(`
    <div>
      <p>
        hello from promise
      </p>
    </div>
  `)
})

it('use(context) called only when needed', () => {
  const { container, rerender } = render(
    <FlagContext value={true}>
      <Flagged showFlag={false} />
    </FlagContext>
  )

  expect(container).toMatchInlineSnapshot(`
    <div>
      <p>
        hidden
      </p>
    </div>
  `)

  rerender(
    <FlagContext value={true}>
      <Flagged showFlag={true} />
    </FlagContext>
  )

  expect(container).toMatchInlineSnapshot(`
    <div>
      <p>
        flag:
        on
      </p>
    </div>
  `)
})

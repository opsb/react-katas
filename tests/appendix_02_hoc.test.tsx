import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { withCounter } from '../src/appendix_02_hoc'

type Props = { label: string; count: number; increment: () => void }
function Display({ label, count, increment }: Props) {
  return (
    <button onClick={increment}>
      {label}: {count}
    </button>
  )
}

it('injects count and increment into the wrapped component', async () => {
  const user = userEvent.setup()
  const Counted = withCounter(Display)
  const { container } = render(<Counted label="hits" />)

  expect(container).toMatchInlineSnapshot(`
    <div>
      <button>
        hits
        :
        0
      </button>
    </div>
  `)

  await user.click(screen.getByRole('button'))
  await user.click(screen.getByRole('button'))

  expect(container).toMatchInlineSnapshot(`
    <div>
      <button>
        hits
        :
        2
      </button>
    </div>
  `)
})

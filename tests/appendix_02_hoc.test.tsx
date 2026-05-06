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
  render(<Counted label="hits" />)
  const button = screen.getByRole('button')
  expect(button).toHaveTextContent('hits: 0')
  await user.click(button)
  await user.click(button)
  expect(button).toHaveTextContent('hits: 2')
})

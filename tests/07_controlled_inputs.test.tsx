import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Profile } from '../src/07_controlled_inputs'

it('echoes name, agreed, color', async () => {
  const user = userEvent.setup()
  render(<Profile />)
  expect(screen.getByTestId('echo')).toHaveTextContent(' | no | red')

  await user.type(screen.getByRole('textbox'), 'Ada')
  await user.click(screen.getByRole('checkbox'))
  await user.selectOptions(screen.getByRole('combobox'), 'green')

  expect(screen.getByTestId('echo')).toHaveTextContent('Ada | yes | green')
})

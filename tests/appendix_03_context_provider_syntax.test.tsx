import { render, screen } from '@testing-library/react'
import {
  CurrentLocale,
  LocaleProvider,
} from '../src/appendix_03_context_provider_syntax'

it('reads the value from a legacy <Ctx.Provider>', () => {
  render(
    <LocaleProvider locale="fr">
      <CurrentLocale />
    </LocaleProvider>
  )
  expect(screen.getByTestId('locale')).toHaveTextContent('fr')
})

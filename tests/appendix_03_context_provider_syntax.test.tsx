import { render } from '@testing-library/react'
import {
  CurrentLocale,
  LocaleProvider,
} from '../src/appendix_03_context_provider_syntax'

it('reads the value from a legacy <Ctx.Provider>', () => {
  const { container } = render(
    <LocaleProvider locale="fr">
      <CurrentLocale />
    </LocaleProvider>
  )
  expect(container).toMatchInlineSnapshot(`
    <div>
      <p
        data-testid="locale"
      >
        fr
      </p>
    </div>
  `)
})

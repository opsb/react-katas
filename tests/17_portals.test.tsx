import { render } from '@testing-library/react'
import { Modal } from '../src/17_portals'

it('renders into the supplied container, not the parent tree', () => {
  const portalRoot = document.createElement('div')
  portalRoot.id = 'portal-root'
  document.body.appendChild(portalRoot)

  const { container } = render(
    <div id="app">
      <Modal container={portalRoot}>
        <p>portal child</p>
      </Modal>
    </div>
  )

  expect(container).toMatchInlineSnapshot(`
    <div>
      <div
        id="app"
      />
    </div>
  `)

  expect(portalRoot).toMatchInlineSnapshot(`
    <div
      id="portal-root"
    >
      <div
        role="dialog"
      >
        <p>
          portal child
        </p>
      </div>
    </div>
  `)

  document.body.removeChild(portalRoot)
})

import { render, screen } from '@testing-library/react'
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

  expect(container.querySelector('[role="dialog"]')).toBeNull()
  expect(portalRoot.querySelector('[role="dialog"]')).not.toBeNull()
  expect(screen.getByText('portal child')).toBeInTheDocument()

  document.body.removeChild(portalRoot)
})

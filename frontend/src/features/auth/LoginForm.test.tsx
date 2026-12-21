import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'
import { LoginForm } from './LoginForm'

const renderForm = (onSuccess = vi.fn()) => {
  render(
    <QueryClientProvider client={new QueryClient()}>
      <LoginForm onSuccess={onSuccess} />
    </QueryClientProvider>,
  )
  return onSuccess
}

afterEach(() => vi.unstubAllGlobals())

it('shows validation errors without calling the api', async () => {
  const fetchMock = vi.fn()
  vi.stubGlobal('fetch', fetchMock)
  renderForm()

  await userEvent.clear(screen.getByLabelText('Correo'))
  await userEvent.clear(screen.getByLabelText('Contraseña'))
  await userEvent.click(screen.getByRole('button', { name: 'Ingresar' }))

  expect(await screen.findByText('Ingresa un correo válido')).toBeInTheDocument()
  expect(screen.getByText('Ingresa tu contraseña')).toBeInTheDocument()
  expect(fetchMock).not.toHaveBeenCalled()
})

it('shows the api error when credentials are rejected', async () => {
  vi.stubGlobal(
    'fetch',
    vi
      .fn()
      .mockResolvedValue(Response.json({ detail: 'Invalid email or password.' }, { status: 401 })),
  )
  const onSuccess = renderForm()

  await userEvent.click(screen.getByRole('button', { name: 'Ingresar' }))

  expect(await screen.findByRole('alert')).toHaveTextContent('Invalid email or password.')
  expect(onSuccess).not.toHaveBeenCalled()
})

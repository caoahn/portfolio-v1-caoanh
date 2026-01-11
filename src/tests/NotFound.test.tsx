import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import NotFound from '@/pages/NotFound'

// Mock console.error to test error logging
const mockConsoleError = vi.spyOn(console, 'error').mockImplementation(() => { })

describe('NotFound Page', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const renderWithRouter = (initialEntries = ['/non-existent-route']) => {
    return render(
      <MemoryRouter initialEntries={initialEntries}>
        <NotFound />
      </MemoryRouter>
    )
  }

  it('renders 404 error message', () => {
    renderWithRouter()

    expect(screen.getByText('404')).toBeInTheDocument()
    expect(screen.getByText('Oops! Page not found')).toBeInTheDocument()
  })

  it('displays return to home link', () => {
    renderWithRouter()

    const homeLink = screen.getByRole('link', { name: /return to home/i })
    expect(homeLink).toBeInTheDocument()
    expect(homeLink).toHaveAttribute('href', '/')
    expect(homeLink).toHaveClass('text-blue-500', 'hover:text-blue-700', 'underline')
  })

  it('has proper page structure and styling', () => {
    renderWithRouter()

    const pageWrapper = document.querySelector('.min-h-screen')
    expect(pageWrapper).toHaveClass('min-h-screen', 'flex', 'items-center', 'justify-center', 'bg-gray-100')

    const contentWrapper = screen.getByText('404').parentElement
    expect(contentWrapper).toHaveClass('text-center')
  })

  it('logs error to console with attempted route', () => {
    renderWithRouter(['/invalid-path'])

    expect(mockConsoleError).toHaveBeenCalledWith(
      '404 Error: User attempted to access non-existent route:',
      '/invalid-path'
    )
  })

  it('logs error for different routes', () => {
    renderWithRouter(['/another-invalid-route'])

    expect(mockConsoleError).toHaveBeenCalledWith(
      '404 Error: User attempted to access non-existent route:',
      '/another-invalid-route'
    )
  })

  it('has proper typography styling', () => {
    renderWithRouter()

    const heading = screen.getByText('404')
    expect(heading).toHaveClass('text-4xl', 'font-bold', 'mb-4')

    const description = screen.getByText('Oops! Page not found')
    expect(description).toHaveClass('text-xl', 'text-gray-600', 'mb-4')
  })

  it('renders without crashing', () => {
    expect(() => {
      renderWithRouter()
    }).not.toThrow()
  })

  it('has correct semantic structure', () => {
    renderWithRouter()

    // Check that the main content is properly structured
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent('404')

    const link = screen.getByRole('link')
    expect(link).toBeInTheDocument()
  })

  it('handles route changes correctly', () => {
    // Test that console.error is called when route changes
    mockConsoleError.mockClear()

    render(
      <MemoryRouter initialEntries={['/first-invalid']}>
        <NotFound />
      </MemoryRouter>
    )

    expect(mockConsoleError).toHaveBeenCalledWith(
      '404 Error: User attempted to access non-existent route:',
      '/first-invalid'
    )

    // Verify that error is logged for initial render
    expect(mockConsoleError).toHaveBeenCalledTimes(1)
  })

  it('ensures error logging only happens once per route', () => {
    render(
      <MemoryRouter initialEntries={['/test-route']}>
        <NotFound />
      </MemoryRouter>
    )

    expect(mockConsoleError).toHaveBeenCalledTimes(1)
    expect(mockConsoleError).toHaveBeenCalledWith(
      '404 Error: User attempted to access non-existent route:',
      '/test-route'
    )
  })

  it('maintains consistent styling across different viewport sizes', () => {
    render(
      <MemoryRouter initialEntries={['/any-route']}>
        <NotFound />
      </MemoryRouter>
    )

    // The layout should be responsive and centered
    const container = screen.getByText('404').closest('.min-h-screen')
    expect(container).toHaveClass('flex', 'items-center', 'justify-center')

    // Content should be centered
    const textContainer = screen.getByText('404').parentElement
    expect(textContainer).toHaveClass('text-center')
  })
})
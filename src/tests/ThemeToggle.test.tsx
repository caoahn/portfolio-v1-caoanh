import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ThemeToggle } from '@/components/ThemeToggle'

// Mock the ThemeProvider hook
const mockSetTheme = vi.fn()
const mockTheme = vi.fn()

vi.mock('@/components/ThemeProvider', () => ({
  useTheme: () => ({
    theme: mockTheme(),
    setTheme: mockSetTheme
  })
}))

describe('ThemeToggle Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders the theme toggle button', () => {
    mockTheme.mockReturnValue('light')
    render(<ThemeToggle />)

    const button = screen.getByRole('button')
    expect(button).toBeInTheDocument()
    expect(button).toHaveClass('h-10', 'w-20', 'px-2', 'relative', 'overflow-hidden')
  })

  it('displays sun icon when theme is light', () => {
    mockTheme.mockReturnValue('light')
    render(<ThemeToggle />)

    // Sun icon should be visible
    const sunIcon = document.querySelector('.text-primary')
    expect(sunIcon).toBeInTheDocument()
  })

  it('displays moon icon when theme is dark', () => {
    mockTheme.mockReturnValue('dark')
    render(<ThemeToggle />)

    // Moon icon should be visible
    const moonIcon = document.querySelector('.text-yellow-400')
    expect(moonIcon).toBeInTheDocument()
  })

  it('toggles from light to dark theme when clicked', () => {
    mockTheme.mockReturnValue('light')
    render(<ThemeToggle />)

    const button = screen.getByRole('button')
    fireEvent.click(button)

    expect(mockSetTheme).toHaveBeenCalledWith('dark')
  })

  it('toggles from dark to light theme when clicked', () => {
    mockTheme.mockReturnValue('dark')
    render(<ThemeToggle />)

    const button = screen.getByRole('button')
    fireEvent.click(button)

    expect(mockSetTheme).toHaveBeenCalledWith('light')
  })

  it('has correct button attributes and classes', () => {
    mockTheme.mockReturnValue('light')
    render(<ThemeToggle />)

    const button = screen.getByRole('button')
    expect(button).toHaveClass(
      'h-10',
      'w-20',
      'px-2',
      'relative',
      'overflow-hidden',
      'border-2',
      'hover:scale-105',
      'transition-all',
      'duration-300',
      'bg-background/80',
      'backdrop-blur-sm'
    )
  })

  it('displays correct background for light theme', () => {
    mockTheme.mockReturnValue('light')
    render(<ThemeToggle />)

    const backgroundSlider = document.querySelector('.bg-primary\\/10')
    expect(backgroundSlider).toBeInTheDocument()
    expect(backgroundSlider).toHaveClass('border', 'border-primary/20')
  })

  it('displays correct background for dark theme', () => {
    mockTheme.mockReturnValue('dark')
    render(<ThemeToggle />)

    const backgroundSlider = document.querySelector('.bg-slate-800')
    expect(backgroundSlider).toBeInTheDocument()
  })

  it('has proper accessibility attributes', () => {
    mockTheme.mockReturnValue('light')
    render(<ThemeToggle />)

    const button = screen.getByRole('button')
    expect(button).toBeInTheDocument()

    // Check for screen reader text
    expect(screen.getByText('Toggle between light and dark mode')).toBeInTheDocument()
  })

  it('applies transition classes correctly', () => {
    mockTheme.mockReturnValue('light')
    render(<ThemeToggle />)

    const backgroundSlider = document.querySelector('.absolute.inset-0\\.5')
    expect(backgroundSlider).toHaveClass('transition-all', 'duration-300')

    const iconContainer = document.querySelector('.relative.z-10')
    expect(iconContainer).toBeInTheDocument()
  })

  it('renders with correct button properties', () => {
    mockTheme.mockReturnValue('light')
    render(<ThemeToggle />)

    const button = screen.getByRole('button')
    // Button should have correct styling classes
    expect(button).toHaveClass('h-10', 'w-20', 'px-2')
  })

  it('has proper icon styling', () => {
    mockTheme.mockReturnValue('light')
    render(<ThemeToggle />)

    const icon = document.querySelector('.h-4.w-4')
    expect(icon).toBeInTheDocument()
    expect(icon).toHaveClass('transition-all', 'duration-300')
  })

  it('maintains correct z-index layering', () => {
    mockTheme.mockReturnValue('light')
    render(<ThemeToggle />)

    const iconContainer = document.querySelector('.relative.z-10')
    expect(iconContainer).toBeInTheDocument()
    expect(iconContainer).toHaveClass('flex', 'items-center', 'justify-center', 'w-full')
  })

  it('handles theme switching multiple times', () => {
    mockTheme.mockReturnValue('light')
    const { rerender } = render(<ThemeToggle />)

    const button = screen.getByRole('button')

    // First click: light -> dark
    fireEvent.click(button)
    expect(mockSetTheme).toHaveBeenCalledWith('dark')

    // Update mock for dark theme
    mockTheme.mockReturnValue('dark')
    rerender(<ThemeToggle />)

    // Second click: dark -> light
    fireEvent.click(button)
    expect(mockSetTheme).toHaveBeenCalledWith('light')
  })
})
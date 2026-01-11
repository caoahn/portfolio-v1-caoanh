import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import Navigation from '@/components/Navigation'

// Mock the ThemeToggle component
vi.mock('@/components/ThemeToggle', () => ({
  ThemeToggle: () => <div data-testid="theme-toggle">Theme Toggle</div>
}))

// Mock scroll behavior
const mockScrollIntoView = vi.fn()
Element.prototype.scrollIntoView = mockScrollIntoView

describe('Navigation Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Mock getElementById to return an element
    document.getElementById = vi.fn().mockReturnValue({
      scrollIntoView: mockScrollIntoView
    })

    // Reset body overflow style
    document.body.style.overflow = 'unset'
  })

  it('renders the navigation with portfolio logo', () => {
    render(<Navigation />)

    expect(screen.getByText('Portfolio')).toBeInTheDocument()
  })

  it('renders all navigation items', () => {
    render(<Navigation />)

    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('About')).toBeInTheDocument()
    expect(screen.getByText('Projects')).toBeInTheDocument()
    expect(screen.getByText('Skills')).toBeInTheDocument()
    expect(screen.getByText('Contact')).toBeInTheDocument()
  })

  it('renders theme toggle component', () => {
    render(<Navigation />)

    expect(screen.getByTestId('theme-toggle')).toBeInTheDocument()
  })

  it('scrolls to correct section when navigation item is clicked', () => {
    render(<Navigation />)

    fireEvent.click(screen.getByText('About'))
    expect(document.getElementById).toHaveBeenCalledWith('about')
    expect(mockScrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' })

    fireEvent.click(screen.getByText('Projects'))
    expect(document.getElementById).toHaveBeenCalledWith('projects')
  })

  it('scrolls to hero section when portfolio logo is clicked', () => {
    render(<Navigation />)

    fireEvent.click(screen.getByText('Portfolio'))
    expect(document.getElementById).toHaveBeenCalledWith('hero')
    expect(mockScrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' })
  })

  it('toggles mobile menu when menu button is clicked', () => {
    render(<Navigation />)

    // Find mobile menu button (should be hidden on desktop)
    const menuButton = screen.getByRole('button', { name: '' }) // Menu icon has no accessible name
    fireEvent.click(menuButton)

    // Check if mobile menu is opened (Menu text should be visible)
    expect(screen.getByText('Menu')).toBeInTheDocument()
  })

  it('closes mobile menu when navigation item is clicked', () => {
    render(<Navigation />)

    // Open mobile menu
    const menuButton = screen.getByRole('button', { name: '' })
    fireEvent.click(menuButton)

    // Click a navigation item in mobile menu
    fireEvent.click(screen.getAllByText('About')[1]) // Second instance is in mobile menu

    // Menu should close and scroll should happen
    expect(document.getElementById).toHaveBeenCalledWith('about')
    expect(mockScrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' })
  })

  it('locks body scroll when mobile menu is open', () => {
    render(<Navigation />)

    // Open mobile menu
    const menuButton = screen.getByRole('button', { name: '' })
    fireEvent.click(menuButton)

    expect(document.body.style.overflow).toBe('hidden')
  })

  it('unlocks body scroll when mobile menu is closed', () => {
    render(<Navigation />)

    // Open mobile menu
    const menuButton = screen.getByRole('button', { name: '' })
    fireEvent.click(menuButton)

    // Close mobile menu by clicking menu button again
    fireEvent.click(menuButton)

    expect(document.body.style.overflow).toBe('unset')
  })

  it('closes mobile menu when overlay is clicked', () => {
    render(<Navigation />)

    // Open mobile menu
    const menuButton = screen.getByRole('button', { name: '' })
    fireEvent.click(menuButton)

    // Click overlay
    const overlay = document.querySelector('.fixed.inset-0.bg-black\\/50')
    if (overlay) {
      fireEvent.click(overlay)
    }

    expect(document.body.style.overflow).toBe('unset')
  })

  it('applies scroll-based styling classes', () => {
    render(<Navigation />)

    // Simulate scroll event
    Object.defineProperty(window, 'scrollY', { value: 100, writable: true })
    fireEvent.scroll(window)

    const nav = document.querySelector('nav')
    expect(nav).toHaveClass('bg-background/95', 'backdrop-blur-lg')
  })

  it('handles case when element is not found in scroll function', () => {
    document.getElementById = vi.fn().mockReturnValue(null)

    render(<Navigation />)

    fireEvent.click(screen.getByText('About'))
    expect(document.getElementById).toHaveBeenCalledWith('about')
    expect(mockScrollIntoView).not.toHaveBeenCalled()
  })

  it('has proper navigation structure and classes', () => {
    render(<Navigation />)

    const nav = screen.getByRole('navigation')
    expect(nav).toHaveClass('fixed', 'top-0', 'left-0', 'right-0', 'z-50')
  })

  it('renders desktop navigation items with correct classes', () => {
    render(<Navigation />)

    const desktopNav = document.querySelector('.hidden.md\\:flex')
    expect(desktopNav).toBeInTheDocument()
    expect(desktopNav).toHaveClass('hidden', 'md:flex', 'items-center', 'space-x-8')
  })

  it('renders mobile menu button with correct classes', () => {
    render(<Navigation />)

    const mobileButton = document.querySelector('.md\\:hidden')
    expect(mobileButton).toBeInTheDocument()
  })

  it('applies hover effects to navigation items', () => {
    render(<Navigation />)

    const aboutButton = screen.getByText('About')
    expect(aboutButton).toHaveClass('group')

    // Check for hover underline effect
    const underline = aboutButton.parentElement?.querySelector('.absolute.-bottom-1')
    expect(underline).toHaveClass('group-hover:w-full')
  })

  it('cleans up scroll event listener on unmount', () => {
    const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener')
    const { unmount } = render(<Navigation />)

    unmount()
    expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function))
  })

  it('resets body overflow on component unmount', () => {
    const { unmount } = render(<Navigation />)

    // Open mobile menu first
    const menuButton = screen.getByRole('button', { name: '' })
    fireEvent.click(menuButton)

    unmount()
    expect(document.body.style.overflow).toBe('unset')
  })
})
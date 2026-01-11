import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import Index from '@/pages/Index'

// Mock all the components
vi.mock('@/components/Navigation', () => ({
  default: () => <nav data-testid="navigation">Navigation</nav>
}))

vi.mock('@/components/Hero', () => ({
  default: () => <section data-testid="hero">Hero</section>
}))

vi.mock('@/components/About', () => ({
  default: () => <section data-testid="about">About</section>
}))

vi.mock('@/components/Projects', () => ({
  default: () => <section data-testid="projects">Projects</section>
}))

vi.mock('@/components/Skills', () => ({
  default: () => <section data-testid="skills">Skills</section>
}))

vi.mock('@/components/Contact', () => ({
  default: () => <section data-testid="contact">Contact</section>
}))

vi.mock('@/components/Footer', () => ({
  default: () => <footer data-testid="footer">Footer</footer>
}))

describe('Index Page', () => {
  const renderWithRouter = (component: React.ReactNode) => {
    return render(<MemoryRouter>{component}</MemoryRouter>)
  }

  it('renders all main sections in correct order', () => {
    renderWithRouter(<Index />)

    // Check that all components are rendered
    expect(screen.getByTestId('navigation')).toBeInTheDocument()
    expect(screen.getByTestId('hero')).toBeInTheDocument()
    expect(screen.getByTestId('about')).toBeInTheDocument()
    expect(screen.getByTestId('projects')).toBeInTheDocument()
    expect(screen.getByTestId('skills')).toBeInTheDocument()
    expect(screen.getByTestId('contact')).toBeInTheDocument()
    expect(screen.getByTestId('footer')).toBeInTheDocument()
  })

  it('has correct page structure with proper semantic elements', () => {
    renderWithRouter(<Index />)

    // Check for main semantic structure
    const mainElement = screen.getByRole('main')
    expect(mainElement).toBeInTheDocument()

    // Check that navigation is outside of main
    const navigation = screen.getByTestId('navigation')
    expect(navigation).toBeInTheDocument()
    expect(mainElement).not.toContainElement(navigation)

    // Check that footer is outside of main
    const footer = screen.getByTestId('footer')
    expect(footer).toBeInTheDocument()
    expect(mainElement).not.toContainElement(footer)
  })

  it('renders sections in the correct order within main', () => {
    renderWithRouter(<Index />)

    const main = screen.getByRole('main')
    const sections = main.querySelectorAll('[data-testid]')

    // Verify the order of sections within main
    expect(sections[0]).toHaveAttribute('data-testid', 'hero')
    expect(sections[1]).toHaveAttribute('data-testid', 'about')
    expect(sections[2]).toHaveAttribute('data-testid', 'projects')
    expect(sections[3]).toHaveAttribute('data-testid', 'skills')
    expect(sections[4]).toHaveAttribute('data-testid', 'contact')
  })

  it('has proper page wrapper with correct classes', () => {
    renderWithRouter(<Index />)

    const pageWrapper = screen.getByTestId('navigation').closest('div')
    expect(pageWrapper).toHaveClass('min-h-screen', 'bg-background')
  })

  it('renders without crashing', () => {
    expect(() => {
      renderWithRouter(<Index />)
    }).not.toThrow()
  })

  it('contains all expected page sections', () => {
    renderWithRouter(<Index />)

    // Verify all required sections are present
    const expectedSections = ['navigation', 'hero', 'about', 'projects', 'skills', 'contact', 'footer']

    expectedSections.forEach(section => {
      expect(screen.getByTestId(section)).toBeInTheDocument()
    })
  })

  it('has proper document structure', () => {
    renderWithRouter(<Index />)

    // Check that the page has proper HTML structure
    const wrapper = document.querySelector('.min-h-screen.bg-background')
    expect(wrapper).toBeInTheDocument()

    // Check navigation is at the top level
    const nav = screen.getByTestId('navigation')
    expect(wrapper).toContainElement(nav)

    // Check main content is properly structured
    const main = screen.getByRole('main')
    expect(wrapper).toContainElement(main)

    // Check footer is at the bottom
    const footer = screen.getByTestId('footer')
    expect(wrapper).toContainElement(footer)
  })
})
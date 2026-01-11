import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import Skills from '@/components/Skills'

// Mock the IntersectionObserver
const mockObserve = vi.fn()
const mockUnobserve = vi.fn()
const mockDisconnect = vi.fn()

global.IntersectionObserver = vi.fn().mockImplementation((callback) => ({
  observe: mockObserve,
  unobserve: mockUnobserve,
  disconnect: mockDisconnect,
  trigger: (isIntersecting: boolean) => {
    callback([{ isIntersecting }])
  }
}))

describe('Skills Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders the skills section with correct heading', () => {
    render(<Skills />)

    expect(screen.getByRole('heading', { name: /skills & expertise/i })).toBeInTheDocument()
    expect(screen.getByText(/Technologies and tools I work with/)).toBeInTheDocument()
  })

  it('renders tab navigation with correct tabs', () => {
    render(<Skills />)

    expect(screen.getByText('Tech Stack')).toBeInTheDocument()
    expect(screen.getByText('Tools & Platforms')).toBeInTheDocument()
  })

  it('defaults to Tech Stack tab', () => {
    render(<Skills />)

    const techStackTab = screen.getByText('Tech Stack').closest('button')
    expect(techStackTab).toHaveClass('bg-white', 'dark:bg-gray-700', 'text-blue-600')
  })

  it('switches to Tools & Platforms tab when clicked', () => {
    render(<Skills />)

    const toolsTab = screen.getByText('Tools & Platforms')
    fireEvent.click(toolsTab)

    const toolsTabButton = toolsTab.closest('button')
    expect(toolsTabButton).toHaveClass('bg-white', 'dark:bg-gray-700', 'text-blue-600')
  })

  it('renders tech stack skills correctly', () => {
    render(<Skills />)

    // Check for some key technologies
    expect(screen.getByText('HTML')).toBeInTheDocument()
    expect(screen.getByText('CSS')).toBeInTheDocument()
    expect(screen.getByText('JavaScript')).toBeInTheDocument()
    expect(screen.getByText('TypeScript')).toBeInTheDocument()
    expect(screen.getByText('ReactJS')).toBeInTheDocument()
    expect(screen.getByText('NodeJS')).toBeInTheDocument()
  })

  it('displays skill levels correctly', () => {
    render(<Skills />)

    // Check for skill level badges
    const juniorBadges = screen.getAllByText('Junior')
    const fresherBadges = screen.getAllByText('Fresher')

    expect(juniorBadges.length).toBeGreaterThan(0)
    expect(fresherBadges.length).toBeGreaterThan(0)
  })

  it('renders tools when Tools & Platforms tab is active', () => {
    render(<Skills />)

    // Switch to tools tab
    const toolsTab = screen.getByText('Tools & Platforms')
    fireEvent.click(toolsTab)

    // Check for tools
    expect(screen.getByText('Git')).toBeInTheDocument()
    expect(screen.getByText('Docker')).toBeInTheDocument()
    expect(screen.getByText('Postman')).toBeInTheDocument()
    expect(screen.getByText('My Sql')).toBeInTheDocument()
    expect(screen.getByText('MongoDB')).toBeInTheDocument()
  })

  it('applies correct level colors for skill badges', () => {
    render(<Skills />)

    const juniorBadge = screen.getAllByText('Junior')[0]
    expect(juniorBadge).toHaveClass('bg-amber-50', 'text-amber-700', 'border-amber-200')

    const fresherBadge = screen.getAllByText('Fresher')[0]
    expect(fresherBadge).toHaveClass('bg-gray-50', 'text-gray-700', 'border-gray-200')
  })

  it('sets up IntersectionObserver on mount', () => {
    render(<Skills />)

    expect(global.IntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      { threshold: 0.1 }
    )
    expect(mockObserve).toHaveBeenCalled()
  })

  it('has correct section structure and id', () => {
    render(<Skills />)

    const skillsSection = document.querySelector('#skills')
    expect(skillsSection).toBeInTheDocument()
    expect(skillsSection).toHaveAttribute('id', 'skills')
    expect(skillsSection).toHaveClass('section-padding', 'bg-background')
  })

  it('renders skill cards with hover effects', () => {
    render(<Skills />)

    const htmlSkill = screen.getByText('HTML').closest('.group')
    expect(htmlSkill).toHaveClass('group', 'relative', 'bg-white', 'dark:bg-gray-800')
  })

  it('contains specific technologies with correct details', () => {
    render(<Skills />)

    // Check for specific tech stack items
    expect(screen.getByText('C#')).toBeInTheDocument()
    expect(screen.getByText('.NET')).toBeInTheDocument()
    expect(screen.getByText('Unity')).toBeInTheDocument()
    expect(screen.getByText('ExpressJS')).toBeInTheDocument()
    expect(screen.getByText('Tailwind')).toBeInTheDocument()
    expect(screen.getByText('Bootstrap')).toBeInTheDocument()
    expect(screen.getByText('Python')).toBeInTheDocument()
    expect(screen.getByText('Java')).toBeInTheDocument()
    expect(screen.getByText('Flutter')).toBeInTheDocument()
    expect(screen.getByText('Dart')).toBeInTheDocument()
  })

  it('renders grid layout correctly', () => {
    render(<Skills />)

    const gridContainer = screen.getByText('HTML').closest('.grid')
    expect(gridContainer).toHaveClass('grid', 'grid-cols-1', 'md:grid-cols-2', 'lg:grid-cols-3', 'xl:grid-cols-4')
  })

  it('has proper accessibility with tab navigation', () => {
    render(<Skills />)

    const techStackTab = screen.getByRole('button', { name: /tech stack/i })
    const toolsTab = screen.getByRole('button', { name: /tools & platforms/i })

    expect(techStackTab).toBeInTheDocument()
    expect(toolsTab).toBeInTheDocument()
  })

  it('shows correct initial animation classes', () => {
    render(<Skills />)

    // Initially should have opacity-0 classes before intersection
    const heading = screen.getByText(/Skills & Expertise/).closest('div')
    expect(heading).toHaveClass('opacity-0', 'translate-y-8')
  })

  it('renders all tools correctly when tools tab is active', () => {
    render(<Skills />)

    // Switch to tools tab
    fireEvent.click(screen.getByText('Tools & Platforms'))

    // Check all tools are present
    expect(screen.getByText('SQL Server')).toBeInTheDocument()
    expect(screen.getByText('Github')).toBeInTheDocument()
    expect(screen.getByText('Gitlab')).toBeInTheDocument()
  })
})
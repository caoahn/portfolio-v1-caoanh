import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import About from '@/components/About'

// Mock the IntersectionObserver
const mockObserve = vi.fn()
const mockUnobserve = vi.fn()
const mockDisconnect = vi.fn()

global.IntersectionObserver = vi.fn().mockImplementation((callback) => ({
  observe: mockObserve,
  unobserve: mockUnobserve,
  disconnect: mockDisconnect,
  // Simulate intersection for testing
  trigger: (isIntersecting: boolean) => {
    callback([{ isIntersecting }])
  }
}))

describe('About Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders the about section with correct heading', () => {
    render(<About />)

    expect(screen.getByRole('heading', { name: /about me/i })).toBeInTheDocument()
    expect(screen.getByText(/about me/i)).toHaveClass('text-3xl', 'lg:text-4xl', 'font-bold')
  })

  it('renders all personal information paragraphs', () => {
    render(<About />)

    // Check for key information in the about text (use partial matches)
    expect(screen.getByText(/Cao Tuan Anh/)).toBeInTheDocument()
    expect(screen.getByText(/focus on building websites/)).toBeInTheDocument()
    expect(screen.getByText(/Outside of my studies and coding/)).toBeInTheDocument()
  })

  it('renders all highlight cards with correct icons and content', () => {
    render(<About />)

    // Check for highlight cards
    expect(screen.getByText('Clean Code')).toBeInTheDocument()
    expect(screen.getByText('Problem Solving')).toBeInTheDocument()
    expect(screen.getByText('Collaboration')).toBeInTheDocument()

    // Check for descriptions
    expect(screen.getByText(/Writing maintainable, scalable code/)).toBeInTheDocument()
    expect(screen.getByText(/Turning complex challenges into elegant solutions/)).toBeInTheDocument()
    expect(screen.getByText(/Working effectively in teams/)).toBeInTheDocument()
  })

  it('sets up IntersectionObserver on mount', () => {
    render(<About />)

    expect(global.IntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      { threshold: 0.1 }
    )
    expect(mockObserve).toHaveBeenCalled()
  })

  it('disconnects IntersectionObserver on unmount', () => {
    const { unmount } = render(<About />)

    unmount()
    expect(mockDisconnect).toHaveBeenCalled()
  })

  it('applies correct animation classes when not visible', () => {
    render(<About />)

    // Initially should have opacity-0 classes (before intersection)
    const textContainer = screen.getByText(/Cao Tuan Anh/).closest('div').parentElement
    expect(textContainer).toHaveClass('opacity-0', '-translate-x-8')
  })

  it('has correct section structure and id', () => {
    render(<About />)

    const aboutSection = document.querySelector('#about')
    expect(aboutSection).toBeInTheDocument()
    expect(aboutSection).toHaveAttribute('id', 'about')
    expect(aboutSection).toHaveClass('section-padding', 'bg-background')
  })

  it('renders grid layout with correct responsive classes', () => {
    render(<About />)

    const gridContainer = screen.getByText(/Cao Tuan Anh/).closest('.grid')
    expect(gridContainer).toHaveClass('grid', 'lg:grid-cols-2', 'gap-16', 'items-center')
  })

  it('renders highlight cards with proper styling', () => {
    render(<About />)

    const cleanCodeCard = screen.getByText('Clean Code').closest('.skill-card')
    expect(cleanCodeCard).toHaveClass('skill-card', 'p-6', 'rounded-lg')
    
    const problemSolvingCard = screen.getByText('Problem Solving').closest('.skill-card')
    expect(problemSolvingCard).toHaveClass('skill-card', 'p-6', 'rounded-lg')

    const collaborationCard = screen.getByText('Collaboration').closest('.skill-card')
    expect(collaborationCard).toHaveClass('skill-card', 'p-6', 'rounded-lg')
  })

  it('contains correct professional information', () => {
    render(<About />)

    // Check for specific professional details
    expect(screen.getByText(/PTIT/)).toBeInTheDocument()
    expect(screen.getByText(/Ha Noi/)).toBeInTheDocument()
    expect(screen.getByText(/1 year of experience/)).toBeInTheDocument()
    expect(screen.getByText(/Information Technology student/)).toBeInTheDocument()
  })

  it('has proper semantic structure', () => {
    render(<About />)

    // Check for proper heading hierarchy
    const mainHeading = screen.getByRole('heading', { level: 2, name: /about me/i })
    expect(mainHeading).toBeInTheDocument()

    const subHeadings = screen.getAllByRole('heading', { level: 3 })
    expect(subHeadings).toHaveLength(3) // Clean Code, Problem Solving, Collaboration
  })

  it('renders icon containers with correct styling', () => {
    render(<About />)

    // Check that icon containers exist with proper classes
    const iconContainers = document.querySelectorAll('.w-12.h-12.bg-primary\\/10')
    expect(iconContainers).toHaveLength(3) // One for each highlight
  })
})
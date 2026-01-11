import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import Projects from '@/components/Projects'

// Mock useNavigate
const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

// Mock the IntersectionObserver
const mockObserve = vi.fn()
const mockUnobserve = vi.fn()
const mockDisconnect = vi.fn()

global.IntersectionObserver = vi.fn().mockImplementation((callback) => ({
  observe: mockObserve,
  unobserve: mockUnobserve,
  disconnect: mockDisconnect,
}))

describe('Projects Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  const renderWithRouter = (component: React.ReactNode) => {
    return render(<MemoryRouter>{component}</MemoryRouter>)
  }

  it('renders the projects section with correct heading', () => {
    renderWithRouter(<Projects />)

    expect(screen.getByRole('heading', { name: /featured projects/i })).toBeInTheDocument()
    expect(screen.getByText(/A showcase of my recent work/)).toBeInTheDocument()
  })

  it('renders all project cards', () => {
    renderWithRouter(<Projects />)

    expect(screen.getByText('Personal Website')).toBeInTheDocument()
    expect(screen.getByText('Web Shop Shoe')).toBeInTheDocument()
    expect(screen.getByText('Web Shop Shoe Admin')).toBeInTheDocument()
    expect(screen.getByText('Home Page')).toBeInTheDocument()
    expect(screen.getByText('CMS Home Page')).toBeInTheDocument()
  })

  it('displays project descriptions correctly', () => {
    renderWithRouter(<Projects />)

    expect(screen.getByText(/A personal portfolio website built with React/)).toBeInTheDocument()
    expect(screen.getByText(/An e-commerce platform for selling shoes online/)).toBeInTheDocument()
    expect(screen.getByText(/An admin dashboard for managing the Web Shop Shoe/)).toBeInTheDocument()
  })

  it('renders technology tags for each project', () => {
    renderWithRouter(<Projects />)

    // Check for various technologies
    expect(screen.getAllByText('React')).toHaveLength(5) // All projects use React
    expect(screen.getAllByText('TypeScript')).toHaveLength(2)
    expect(screen.getAllByText('Tailwind CSS')).toHaveLength(5)
    expect(screen.getByText('MongoDB')).toBeInTheDocument()
    expect(screen.getByText('Redux')).toBeInTheDocument()
    expect(screen.getAllByText('.NET 8')).toHaveLength(2) // Two projects use .NET 8
  })

  it('renders project images with correct attributes', () => {
    renderWithRouter(<Projects />)

    const images = screen.getAllByRole('img')
    expect(images).toHaveLength(5) // One for each project

    images.forEach(img => {
      expect(img).toHaveAttribute('src')
      expect(img).toHaveAttribute('alt')
    })
  })

  it('navigates to project detail when "View Details" is clicked', () => {
    renderWithRouter(<Projects />)

    const viewDetailsButtons = screen.getAllByText('View Details')
    fireEvent.click(viewDetailsButtons[0]) // Click first project's button

    expect(mockNavigate).toHaveBeenCalledWith('/project/personalwebsite')
  })

  it('opens GitHub links with correct attributes', () => {
    renderWithRouter(<Projects />)

    const codeLinks = screen.getAllByText('Code')
    codeLinks.forEach(link => {
      expect(link.closest('a')).toHaveAttribute('href', 'https://github.com')
      expect(link.closest('a')).toHaveAttribute('target', '_blank')
      expect(link.closest('a')).toHaveAttribute('rel', 'noopener noreferrer')
    })
  })

  it('sets up IntersectionObserver on mount', () => {
    renderWithRouter(<Projects />)

    expect(global.IntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      { threshold: 0.1 }
    )
    expect(mockObserve).toHaveBeenCalled()
  })

  it('has correct section structure and id', () => {
    renderWithRouter(<Projects />)

    const projectsSection = document.querySelector('#projects')
    expect(projectsSection).toBeInTheDocument()
    expect(projectsSection).toHaveAttribute('id', 'projects')
    expect(projectsSection).toHaveClass('section-padding', 'section-background')
  })

  it('renders grid layout with responsive classes', () => {
    renderWithRouter(<Projects />)

    const gridContainer = screen.getByText('Personal Website').closest('.grid')
    expect(gridContainer).toHaveClass('grid', 'md:grid-cols-2', 'lg:grid-cols-3', 'gap-8')
  })

  it('applies hover effects to project cards', () => {
    renderWithRouter(<Projects />)

    const projectCards = screen.getAllByText('Personal Website')[0].closest('.group')
    expect(projectCards).toHaveClass('group', 'overflow-hidden')
  })

  it('renders technology badges with correct styling', () => {
    renderWithRouter(<Projects />)

    const techBadges = document.querySelectorAll('.px-3.py-1.text-xs.font-medium')
    expect(techBadges.length).toBeGreaterThan(0)
  })

  it('contains correct project IDs for navigation', () => {
    renderWithRouter(<Projects />)

    const viewDetailsButtons = screen.getAllByText('View Details')

    // Test navigation for different projects
    fireEvent.click(viewDetailsButtons[1]) // Web Shop Shoe
    expect(mockNavigate).toHaveBeenCalledWith('/project/WebShopShoe')

    fireEvent.click(viewDetailsButtons[2]) // Web Shop Shoe Admin
    expect(mockNavigate).toHaveBeenCalledWith('/project/webshopshoeadmin')
  })

  it('renders action buttons with correct icons', () => {
    renderWithRouter(<Projects />)

    // Check for Eye icons (View Details buttons)
    const viewDetailsButtons = screen.getAllByText('View Details')
    expect(viewDetailsButtons).toHaveLength(5)

    // Check for GitHub icons (Code buttons)
    const codeButtons = screen.getAllByText('Code')
    expect(codeButtons).toHaveLength(5)
  })

  it('shows correct animation classes initially', () => {
    renderWithRouter(<Projects />)

    // Initially should have opacity-0 classes before intersection
    const heading = screen.getByText(/Featured Projects/).closest('div')
    expect(heading).toHaveClass('opacity-0', 'translate-y-8')
  })

  it('has proper image aspect ratio classes', () => {
    renderWithRouter(<Projects />)

    const imageContainers = document.querySelectorAll('.aspect-video')
    expect(imageContainers).toHaveLength(5) // One for each project
  })
})
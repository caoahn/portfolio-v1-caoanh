import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import ProjectDetail from '@/pages/ProjectDetail'

// Mock useParams and useNavigate
const mockNavigate = vi.fn()
const mockParams = { projectId: 'personalwebsite' }

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useParams: () => mockParams,
    useNavigate: () => mockNavigate,
  }
})

// Mock window.scrollTo
Object.defineProperty(window, 'scrollTo', {
  writable: true,
  value: vi.fn(),
})

describe('ProjectDetail Page', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockParams.projectId = 'personalwebsite'
  })

  const renderWithRouter = (component: React.ReactNode) => {
    return render(<MemoryRouter>{component}</MemoryRouter>)
  }

  it('renders project detail for valid project ID', () => {
    renderWithRouter(<ProjectDetail />)

    expect(screen.getByText('Personal Website')).toBeInTheDocument()
    expect(screen.getByText(/A personal portfolio website built with React/)).toBeInTheDocument()
  })

  it('displays project technologies as badges', () => {
    renderWithRouter(<ProjectDetail />)

    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('TypeScript')).toBeInTheDocument()
    expect(screen.getByText('Tailwind CSS')).toBeInTheDocument()
    expect(screen.getByText('Vite')).toBeInTheDocument()
  })

  it('renders action buttons with correct links', () => {
    renderWithRouter(<ProjectDetail />)

    const viewCodeButton = screen.getByRole('link', { name: /view code/i })
    expect(viewCodeButton).toHaveAttribute('href', 'https://github.com')
    expect(viewCodeButton).toHaveAttribute('target', '_blank')

    const liveDemoButton = screen.getByRole('link', { name: /live demo/i })
    expect(liveDemoButton).toHaveAttribute('href', 'https://example.com')
    expect(liveDemoButton).toHaveAttribute('target', '_blank')
  })

  it('displays project details cards', () => {
    renderWithRouter(<ProjectDetail />)

    expect(screen.getByText('Duration')).toBeInTheDocument()
    expect(screen.getByText('0.5 months')).toBeInTheDocument()

    expect(screen.getByText('Team')).toBeInTheDocument()
    expect(screen.getByText('Solo project')).toBeInTheDocument()

    expect(screen.getByText('Status')).toBeInTheDocument()
    expect(screen.getByText('Completed')).toBeInTheDocument()
  })

  it('renders project overview section', () => {
    renderWithRouter(<ProjectDetail />)

    expect(screen.getByText('Project Overview')).toBeInTheDocument()
    expect(screen.getByText(/This personal website showcases my projects/)).toBeInTheDocument()
  })

  it('displays key features list', () => {
    renderWithRouter(<ProjectDetail />)

    expect(screen.getByText('Key Features')).toBeInTheDocument()
    expect(screen.getByText(/Responsive design with Tailwind CSS/)).toBeInTheDocument()
    expect(screen.getByText(/Dark mode support/)).toBeInTheDocument()
    expect(screen.getByText(/SEO optimized/)).toBeInTheDocument()
  })

  it('displays challenges solved list', () => {
    renderWithRouter(<ProjectDetail />)

    expect(screen.getByText('Challenges Solved')).toBeInTheDocument()
    expect(screen.getByText(/Ensuring cross-browser compatibility/)).toBeInTheDocument()
    expect(screen.getByText(/Optimizing images for performance/)).toBeInTheDocument()
  })

  it('renders different project when projectId changes', () => {
    mockParams.projectId = 'WebShopShoe'

    renderWithRouter(<ProjectDetail />)

    expect(screen.getByText('Web Shop Shoe')).toBeInTheDocument()
    expect(screen.getByText(/An e-commerce platform for selling shoes/)).toBeInTheDocument()
    expect(screen.getByText('MongoDB')).toBeInTheDocument()
  })

  it('shows 404 when project is not found', () => {
    mockParams.projectId = 'non-existent-project'

    renderWithRouter(<ProjectDetail />)

    expect(screen.getByText('Project Not Found')).toBeInTheDocument()
    expect(screen.getByText('Back to Home')).toBeInTheDocument()
  })

  it('navigates back to home when back button is clicked', () => {
    renderWithRouter(<ProjectDetail />)

    const backButton = screen.getByText('Back to Projects')
    fireEvent.click(backButton)

    expect(mockNavigate).toHaveBeenCalledWith('/')
  })

  it('navigates back when project not found back button is clicked', () => {
    mockParams.projectId = 'invalid-project'

    renderWithRouter(<ProjectDetail />)

    const backButton = screen.getByText('Back to Home')
    fireEvent.click(backButton)

    expect(mockNavigate).toHaveBeenCalledWith('/')
  })

  it('scrolls to top on component mount', () => {
    renderWithRouter(<ProjectDetail />)

    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
  })

  it('renders project image with correct attributes', () => {
    renderWithRouter(<ProjectDetail />)

    const projectImage = screen.getByRole('img')
    expect(projectImage).toHaveAttribute('src', '../img/portfolio.png')
    expect(projectImage).toHaveAttribute('alt', 'Personal Website')
  })

  it('displays correct project metadata for different projects', () => {
    mockParams.projectId = 'webshopshoeadmin'

    renderWithRouter(<ProjectDetail />)

    expect(screen.getByText('Web Shop Shoe Admin')).toBeInTheDocument()
    expect(screen.getByText('Redux')).toBeInTheDocument()
    expect(screen.getByText('2 month')).toBeInTheDocument() // Duration for this project
  })

  it('renders proper page structure with header and content', () => {
    renderWithRouter(<ProjectDetail />)

    // Check for sticky header
    const header = screen.getByText('Back to Projects').closest('.sticky')
    expect(header).toHaveClass('sticky', 'top-0', 'z-10')

    // Check for main container
    const container = screen.getByText('Personal Website').closest('.container')
    expect(container).toHaveClass('container', 'mx-auto', 'px-6', 'py-8')
  })

  it('applies correct styling to technology badges', () => {
    renderWithRouter(<ProjectDetail />)

    const reactBadge = screen.getByText('React')
    expect(reactBadge).toBeInTheDocument()
    expect(reactBadge).toHaveClass('px-2.5', 'py-0.5', 'text-xs', 'font-semibold')
  })

  it('renders grid layouts correctly', () => {
    renderWithRouter(<ProjectDetail />)

    // Hero section grid
    const heroGrid = screen.getByText('Personal Website').closest('.grid')
    expect(heroGrid).toHaveClass('grid', 'lg:grid-cols-2', 'gap-8', 'items-center')

    // Details cards grid
    const detailsGrid = screen.getByText('Duration').closest('.grid')
    expect(detailsGrid).toHaveClass('grid', 'lg:grid-cols-3', 'gap-8')
  })

  it('handles long project descriptions properly', () => {
    mockParams.projectId = 'cmshomepage'

    renderWithRouter(<ProjectDetail />)

    expect(screen.getByText('CMS HomePage')).toBeInTheDocument()
    expect(screen.getByText(/The main landing page for the CMS platform/)).toBeInTheDocument()

    // Check for additional technologies
    expect(screen.getByText('ASP.NET')).toBeInTheDocument()
    expect(screen.getByText('Tanstack')).toBeInTheDocument()
  })
})
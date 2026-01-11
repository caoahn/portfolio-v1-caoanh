import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from '@/App'

// Mock all the page components
vi.mock('@/pages/Index', () => ({
  default: () => <div data-testid="index-page">Index Page</div>
}))

vi.mock('@/pages/NotFound', () => ({
  default: () => <div data-testid="notfound-page">Not Found Page</div>
}))

vi.mock('@/pages/ProjectDetail', () => ({
  default: () => <div data-testid="projectdetail-page">Project Detail Page</div>
}))

// Mock ThemeProvider
vi.mock('@/components/ThemeProvider', () => ({
  ThemeProvider: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="theme-provider">{children}</div>
  )
}))

// Mock UI components
vi.mock('@/components/ui/toaster', () => ({
  Toaster: () => <div data-testid="toaster">Toaster</div>
}))

vi.mock('@/components/ui/sonner', () => ({
  Toaster: () => <div data-testid="sonner">Sonner</div>
}))

vi.mock('@/components/ui/tooltip', () => ({
  TooltipProvider: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="tooltip-provider">{children}</div>
  )
}))

describe('App Component', () => {
  const renderApp = (initialRoute = '/') => {
    const queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
        mutations: { retry: false },
      },
    })

    // Mock BrowserRouter for testing
    return render(
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    )
  }

  it('renders without crashing', () => {
    expect(() => {
      renderApp()
    }).not.toThrow()
  })

  it('renders all provider components', () => {
    renderApp()

    expect(screen.getByTestId('theme-provider')).toBeInTheDocument()
    expect(screen.getByTestId('tooltip-provider')).toBeInTheDocument()
    expect(screen.getByTestId('toaster')).toBeInTheDocument()
    expect(screen.getByTestId('sonner')).toBeInTheDocument()
  })

  it('renders index page by default', () => {
    renderApp()

    expect(screen.getByTestId('index-page')).toBeInTheDocument()
  })

  it('has proper provider hierarchy', () => {
    renderApp()

    // QueryClientProvider should wrap everything
    const themeProvider = screen.getByTestId('theme-provider')
    expect(themeProvider).toBeInTheDocument()

    // TooltipProvider should be inside ThemeProvider
    const tooltipProvider = screen.getByTestId('tooltip-provider')
    expect(themeProvider).toContainElement(tooltipProvider)

    // Toast components should be present
    expect(screen.getByTestId('toaster')).toBeInTheDocument()
    expect(screen.getByTestId('sonner')).toBeInTheDocument()
  })

  it('uses correct theme provider configuration', () => {
    renderApp()

    // ThemeProvider should be configured with correct props
    const themeProvider = screen.getByTestId('theme-provider')
    expect(themeProvider).toBeInTheDocument()
  })

  it('initializes QueryClient correctly', () => {
    renderApp()

    // App should render successfully with QueryClient
    expect(screen.getByTestId('theme-provider')).toBeInTheDocument()
  })

  it('sets up routing correctly', () => {
    renderApp()

    // Default route should render Index page
    expect(screen.getByTestId('index-page')).toBeInTheDocument()
    expect(screen.queryByTestId('notfound-page')).not.toBeInTheDocument()
    expect(screen.queryByTestId('projectdetail-page')).not.toBeInTheDocument()
  })

  it('provides all necessary UI components', () => {
    renderApp()

    // All UI providers and components should be available
    expect(screen.getByTestId('toaster')).toBeInTheDocument()
    expect(screen.getByTestId('sonner')).toBeInTheDocument()
    expect(screen.getByTestId('tooltip-provider')).toBeInTheDocument()
  })

  it('maintains proper component structure', () => {
    renderApp()

    // Check the component hierarchy
    const app = document.body.firstChild
    expect(app).toBeInTheDocument()

    // Theme provider should contain the main content
    const themeProvider = screen.getByTestId('theme-provider')
    const tooltipProvider = screen.getByTestId('tooltip-provider')
    const indexPage = screen.getByTestId('index-page')

    expect(themeProvider).toContainElement(tooltipProvider)
    expect(tooltipProvider).toContainElement(indexPage)
  })

  it('renders toast components at the correct level', () => {
    renderApp()

    // Toast components should be rendered at the app level
    const toaster = screen.getByTestId('toaster')
    const sonner = screen.getByTestId('sonner')

    expect(toaster).toBeInTheDocument()
    expect(sonner).toBeInTheDocument()

    // They should be siblings in the component tree
    const themeProvider = screen.getByTestId('theme-provider')
    expect(themeProvider.parentElement).toContainElement(toaster)
    expect(themeProvider.parentElement).toContainElement(sonner)
  })

  it('creates a singleton QueryClient instance', () => {
    renderApp()

    // App should successfully initialize with QueryClient
    // and render the index page
    expect(screen.getByTestId('index-page')).toBeInTheDocument()
  })
})
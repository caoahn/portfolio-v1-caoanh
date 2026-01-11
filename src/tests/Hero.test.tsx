import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import Hero from '@/components/Hero'

// Mock the profile image import
vi.mock('@/assets/profile-avatar.jpg', () => ({
  default: 'mocked-profile-image.jpg'
}))

// Mock scroll behavior
const mockScrollIntoView = vi.fn()
Element.prototype.scrollIntoView = mockScrollIntoView

describe('Hero Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Mock getElementById to return an element
    document.getElementById = vi.fn().mockReturnValue({
      scrollIntoView: mockScrollIntoView
    })
  })

  it('renders the hero section with correct content', () => {
    render(<Hero />)

    // Check if main heading is rendered
    expect(screen.getByText(/Hi, I'm/)).toBeInTheDocument()
    expect(screen.getByText('Cao Tuan Anh')).toBeInTheDocument()

    // Check if description is rendered
    expect(screen.getByText(/Software Developer passionate about creating/)).toBeInTheDocument()

    // Check if buttons are rendered
    expect(screen.getByText('View My Work')).toBeInTheDocument()
    expect(screen.getByText('Get In Touch')).toBeInTheDocument()
  })

  it('renders social links correctly', () => {
    render(<Hero />)

    // Find links by href attribute since they have no accessible names
    const allLinks = screen.getAllByRole('link')
    const githubLink = allLinks.find(link => link.getAttribute('href') === 'https://github.com/caoahn')
    const emailLink = allLinks.find(link => link.getAttribute('href') === 'mailto:caotanh04@gmail.com')

    expect(githubLink).toBeInTheDocument()
    expect(githubLink).toHaveAttribute('href', 'https://github.com/caoahn')
    expect(githubLink).toHaveAttribute('target', '_blank')
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer')

    expect(emailLink).toBeInTheDocument()
    expect(emailLink).toHaveAttribute('href', 'mailto:caotanh04@gmail.com')
  })

  it('renders profile image with correct attributes', () => {
    render(<Hero />)

    const profileImage = screen.getByRole('img', { name: /cao anh/i })
    expect(profileImage).toBeInTheDocument()
    expect(profileImage).toHaveAttribute('src', 'https://i1.sndcdn.com/avatars-000214125831-5q6tdw-t500x500.jpg')
    expect(profileImage).toHaveAttribute('alt', 'Cao Anh')
  })

  it('calls scrollToSection when "View My Work" button is clicked', () => {
    render(<Hero />)

    const viewWorkButton = screen.getByText('View My Work')
    fireEvent.click(viewWorkButton)

    expect(document.getElementById).toHaveBeenCalledWith('projects')
    expect(mockScrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' })
  })

  it('calls scrollToSection when "Get In Touch" button is clicked', () => {
    render(<Hero />)

    const getInTouchButton = screen.getByText('Get In Touch')
    fireEvent.click(getInTouchButton)

    expect(document.getElementById).toHaveBeenCalledWith('contact')
    expect(mockScrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' })
  })

  it('calls scrollToSection when arrow down button is clicked', () => {
    render(<Hero />)

    // Find the arrow button at the bottom
    const arrowButton = screen.getByRole('button', { name: '' }) // ArrowDown icon doesn't have accessible name
    fireEvent.click(arrowButton)

    expect(document.getElementById).toHaveBeenCalledWith('about')
    expect(mockScrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' })
  })

  it('applies animation classes after component mounts', async () => {
    render(<Hero />)

    // The component should set isVisible to true after mounting
    await waitFor(() => {
      const textSection = screen.getByText(/Hi, I'm/).closest('div')
      expect(textSection).toHaveClass('opacity-100', 'translate-y-0')
    })
  })

  it('handles case when element is not found in scrollToSection', () => {
    document.getElementById = vi.fn().mockReturnValue(null)

    render(<Hero />)

    const viewWorkButton = screen.getByText('View My Work')
    fireEvent.click(viewWorkButton)

    expect(document.getElementById).toHaveBeenCalledWith('projects')
    expect(mockScrollIntoView).not.toHaveBeenCalled()
  })

  it('has correct section structure and classes', () => {
    render(<Hero />)

    // Check if hero section has correct id and classes
    const heroElement = screen.getByText('Hi, I\'m').closest('section')
    expect(heroElement).toBeInTheDocument()
    expect(heroElement).toHaveAttribute('id', 'hero')
    expect(heroElement).toHaveClass('gradient-hero', 'min-h-screen', 'flex', 'items-center')
  })

  it('renders responsive classes correctly', () => {
    render(<Hero />)

    // Check if responsive classes are applied to the heading
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveClass('text-4xl', 'md:text-5xl', 'lg:text-6xl', 'font-bold')
  })
})
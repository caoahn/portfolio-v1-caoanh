import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import userEvent from '@testing-library/user-event'
import Contact from '@/components/Contact'

// Mock the toast hook
const mockToast = vi.fn()
vi.mock('@/hooks/use-toast', () => ({
  useToast: () => ({
    toast: mockToast
  })
}))

// Mock the IntersectionObserver
const mockObserve = vi.fn()
const mockUnobserve = vi.fn()
const mockDisconnect = vi.fn()

global.IntersectionObserver = vi.fn().mockImplementation((callback) => ({
  observe: mockObserve,
  unobserve: mockUnobserve,
  disconnect: mockDisconnect,
}))

describe('Contact Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders the contact section with correct heading', () => {
    render(<Contact />)

    expect(screen.getByRole('heading', { name: /let's work together/i })).toBeInTheDocument()
    expect(screen.getByText(/Have a project in mind or just want to say hi/)).toBeInTheDocument()
  })

  it('renders the contact form with all fields', () => {
    render(<Contact />)

    expect(screen.getByPlaceholderText('Your Name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('your.email@example.com')).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Tell me about your project/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument()
  })

  it('renders social links with correct attributes', () => {
    render(<Contact />)

    // Check email link
    const emailLink = screen.getByRole('link', { name: /email/i })
    expect(emailLink).toHaveAttribute('href', 'mailto:caotanh04@gmail.com')

    // Check GitHub link
    const githubLink = screen.getByRole('link', { name: /github/i })
    expect(githubLink).toHaveAttribute('href', 'https://github.com/caoahn')
    expect(githubLink).toHaveAttribute('target', '_blank')

    // Check LinkedIn link
    const linkedinLink = screen.getByRole('link', { name: /linkedin/i })
    expect(linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/tuan-anh-cao-bb920932b/')
    expect(linkedinLink).toHaveAttribute('target', '_blank')

    // Check Facebook link
    const facebookLink = screen.getByRole('link', { name: /facebook/i })
    expect(facebookLink).toHaveAttribute('href', 'https://facebook.com')
    expect(facebookLink).toHaveAttribute('target', '_blank')
  })

  it('updates form data when user types in fields', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    const nameInput = screen.getByPlaceholderText('Your Name')
    const emailInput = screen.getByPlaceholderText('your.email@example.com')
    const messageInput = screen.getByPlaceholderText(/Tell me about your project/)

    await user.type(nameInput, 'John Doe')
    await user.type(emailInput, 'john@example.com')
    await user.type(messageInput, 'Hello, I have a project idea')

    expect(nameInput).toHaveValue('John Doe')
    expect(emailInput).toHaveValue('john@example.com')
    expect(messageInput).toHaveValue('Hello, I have a project idea')
  })

  it('submits form and shows success toast', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    // Fill out the form
    await user.type(screen.getByPlaceholderText('Your Name'), 'John Doe')
    await user.type(screen.getByPlaceholderText('your.email@example.com'), 'john@example.com')
    await user.type(screen.getByPlaceholderText(/Tell me about your project/), 'Test message')

    // Submit the form
    const submitButton = screen.getByRole('button', { name: /send message/i })
    await user.click(submitButton)

    // Check that button shows loading state
    expect(screen.getByText('Sending...')).toBeInTheDocument()

    // Wait for form submission to complete
    await waitFor(() => {
      expect(mockToast).toHaveBeenCalledWith({
        title: "Message sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      })
    })
  })

  it('clears form after successful submission', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    // Fill and submit form
    const nameInput = screen.getByPlaceholderText('Your Name')
    const emailInput = screen.getByPlaceholderText('your.email@example.com')
    const messageInput = screen.getByPlaceholderText(/Tell me about your project/)

    await user.type(nameInput, 'John Doe')
    await user.type(emailInput, 'john@example.com')
    await user.type(messageInput, 'Test message')

    await user.click(screen.getByRole('button', { name: /send message/i }))

    // Wait for form to be cleared
    await waitFor(() => {
      expect(nameInput).toHaveValue('')
      expect(emailInput).toHaveValue('')
      expect(messageInput).toHaveValue('')
    })
  })

  it('validates required fields', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    const submitButton = screen.getByRole('button', { name: /send message/i })
    await user.click(submitButton)

    // Check that required attributes are present
    expect(screen.getByPlaceholderText('Your Name')).toHaveAttribute('required')
    expect(screen.getByPlaceholderText('your.email@example.com')).toHaveAttribute('required')
    expect(screen.getByPlaceholderText(/Tell me about your project/)).toHaveAttribute('required')
  })

  it('sets up IntersectionObserver on mount', () => {
    render(<Contact />)

    expect(global.IntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      { threshold: 0.1 }
    )
    expect(mockObserve).toHaveBeenCalled()
  })

  it('has correct section structure and id', () => {
    render(<Contact />)

    const contactSection = document.querySelector('#contact')
    expect(contactSection).toBeInTheDocument()
    expect(contactSection).toHaveAttribute('id', 'contact')
    expect(contactSection).toHaveClass('section-padding', 'section-background')
  })

  it('renders contact information section', () => {
    render(<Contact />)

    expect(screen.getByText('Get in touch')).toBeInTheDocument()
    expect(screen.getByText(/I'm always interested in new opportunities/)).toBeInTheDocument()
    expect(screen.getByText('Connect with me')).toBeInTheDocument()
  })

  it('renders quick response information card', () => {
    render(<Contact />)

    expect(screen.getByText('Quick Response')).toBeInTheDocument()
    expect(screen.getByText(/I typically respond to emails within 24 hours/)).toBeInTheDocument()
  })

  it('has proper form validation attributes', () => {
    render(<Contact />)

    const emailInput = screen.getByPlaceholderText('your.email@example.com')
    expect(emailInput).toHaveAttribute('type', 'email')

    const messageTextarea = screen.getByPlaceholderText(/Tell me about your project/)
    expect(messageTextarea).toHaveAttribute('rows', '6')
  })

  it('disables submit button while submitting', async () => {
    const user = userEvent.setup()
    render(<Contact />)

    // Fill out required fields
    await user.type(screen.getByPlaceholderText('Your Name'), 'John Doe')
    await user.type(screen.getByPlaceholderText('your.email@example.com'), 'john@example.com')
    await user.type(screen.getByPlaceholderText(/Tell me about your project/), 'Test message')

    const submitButton = screen.getByRole('button', { name: /send message/i })
    await user.click(submitButton)

    expect(screen.getByRole('button', { name: /sending/i })).toBeDisabled()
  })

  it('renders grid layout correctly', () => {
    render(<Contact />)

    const gridContainer = screen.getByText('Send me a message').closest('.grid')
    expect(gridContainer).toHaveClass('grid', 'lg:grid-cols-2', 'gap-12')
  })

  it('shows correct animation classes initially', () => {
    render(<Contact />)

    // Initially should have opacity-0 classes before intersection
    const heading = screen.getByText(/Let's Work Together/).closest('div')
    expect(heading).toHaveClass('opacity-0', 'translate-y-8')
  })
})
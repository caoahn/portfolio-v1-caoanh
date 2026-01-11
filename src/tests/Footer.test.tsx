import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Footer from '@/components/Footer'

describe('Footer Component', () => {
  it('renders the footer with correct copyright text', () => {
    render(<Footer />)

    const currentYear = new Date().getFullYear()
    expect(screen.getByText(`© ${currentYear} Cao Anh. All rights reserved.`)).toBeInTheDocument()
  })

  it('displays the technologies used', () => {
    render(<Footer />)

    expect(screen.getByText('Built with React, TypeScript & Tailwind CSS')).toBeInTheDocument()
  })

  it('has correct semantic structure', () => {
    render(<Footer />)

    const footer = screen.getByRole('contentinfo')
    expect(footer).toBeInTheDocument()
    expect(footer).toHaveClass('bg-primary', 'text-primary-foreground')
  })

  it('has proper responsive layout classes', () => {
    render(<Footer />)

    const footer = screen.getByRole('contentinfo')
    const container = footer.querySelector('.section-container')
    expect(container).toBeInTheDocument()

    const flexContainer = footer.querySelector('.py-8.flex')
    expect(flexContainer).toHaveClass('py-8', 'flex', 'flex-col', 'md:flex-row', 'items-center', 'justify-between', 'gap-4')
  })

  it('applies correct text alignment classes', () => {
    render(<Footer />)

    const copyrightSection = screen.getByText(/© \d{4} Cao Anh/).closest('div')
    expect(copyrightSection).toHaveClass('text-center', 'md:text-left')

    const techSection = screen.getByText(/Built with React, TypeScript & Tailwind CSS/).closest('div')
    expect(techSection).toHaveClass('text-center', 'md:text-right')
  })

  it('applies correct opacity classes to text elements', () => {
    render(<Footer />)

    const copyrightText = screen.getByText(/© \d{4} Cao Anh/)
    expect(copyrightText).toHaveClass('text-sm', 'opacity-90')

    const techText = screen.getByText(/Built with React, TypeScript & Tailwind CSS/)
    expect(techText).toHaveClass('text-sm', 'opacity-75')
  })

  it('displays current year dynamically', () => {
    render(<Footer />)

    const currentYear = new Date().getFullYear()
    const copyrightText = screen.getByText(new RegExp(`© ${currentYear}`))
    expect(copyrightText).toBeInTheDocument()
  })

  it('renders with proper section container structure', () => {
    render(<Footer />)

    const footer = screen.getByRole('contentinfo')
    const sectionContainer = footer.querySelector('.section-container')
    expect(sectionContainer).toBeInTheDocument()
  })

  it('has correct color scheme classes', () => {
    render(<Footer />)

    const footer = screen.getByRole('contentinfo')
    expect(footer).toHaveClass('bg-primary', 'text-primary-foreground')
  })

  it('contains all expected text content', () => {
    render(<Footer />)

    // Check for copyright holder name
    expect(screen.getByText(/Cao Anh/)).toBeInTheDocument()

    // Check for rights statement
    expect(screen.getByText(/All rights reserved/)).toBeInTheDocument()

    // Check for technology stack
    expect(screen.getByText(/React/)).toBeInTheDocument()
    expect(screen.getByText(/TypeScript/)).toBeInTheDocument()
    expect(screen.getByText(/Tailwind CSS/)).toBeInTheDocument()
  })
})
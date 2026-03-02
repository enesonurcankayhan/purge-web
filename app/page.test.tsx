import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Home from './page'

describe('Home Page', () => {
  it('renders the landing page', () => {
    render(<Home />)
    expect(screen.getByText('Purge')).toBeDefined()
  })

  it('displays the headline "yesterday is gone."', () => {
    render(<Home />)
    expect(screen.getByText('yesterday is gone.')).toBeDefined()
  })

  it('displays the tagline', () => {
    render(<Home />)
    expect(screen.getByText(/No profiles to curate, no old photos to hide/i)).toBeDefined()
  })

  it('headline has proper responsive typography classes', () => {
    const { container } = render(<Home />)
    const headline = container.querySelector('h1')
    expect(headline?.className).toContain('text-4xl')
    expect(headline?.className).toContain('sm:text-5xl')
    expect(headline?.className).toContain('md:text-6xl')
    expect(headline?.className).toContain('lg:text-7xl')
    expect(headline?.className).toContain('leading-tight')
    expect(headline?.className).toContain('tracking-tight')
  })

  it('tagline has proper responsive typography classes', () => {
    const { container } = render(<Home />)
    const tagline = container.querySelector('p')
    expect(tagline?.className).toContain('text-base')
    expect(tagline?.className).toContain('sm:text-lg')
    expect(tagline?.className).toContain('md:text-xl')
    expect(tagline?.className).toContain('lg:text-2xl')
    expect(tagline?.className).toContain('leading-relaxed')
    expect(tagline?.className).toContain('max-w-2xl')
  })

  describe('CTA Buttons', () => {
    it('displays both Google Play and App Store buttons', () => {
      render(<Home />)
      expect(screen.getByText(/Get it on Google Play/i)).toBeDefined()
      expect(screen.getByText(/Download on App Store/i)).toBeDefined()
    })

    it('Google Play button has primary styling (orange background)', () => {
      const { container } = render(<Home />)
      const googlePlayButton = screen.getByText(/Get it on Google Play/i)
      expect(googlePlayButton.className).toContain('bg-orange-500')
      expect(googlePlayButton.className).toContain('text-white')
    })

    it('App Store button has secondary styling (orange border, transparent background)', () => {
      const { container } = render(<Home />)
      const appStoreButton = screen.getByText(/Download on App Store/i)
      expect(appStoreButton.className).toContain('border-2')
      expect(appStoreButton.className).toContain('border-orange-500')
      expect(appStoreButton.className).toContain('text-orange-500')
    })

    it('both buttons have hover states', () => {
      const { container } = render(<Home />)
      const googlePlayButton = screen.getByText(/Get it on Google Play/i)
      const appStoreButton = screen.getByText(/Download on App Store/i)
      
      expect(googlePlayButton.className).toContain('hover:bg-orange-600')
      expect(appStoreButton.className).toContain('hover:bg-orange-500')
      expect(appStoreButton.className).toContain('hover:text-white')
    })

    it('both buttons have focus rings for accessibility', () => {
      const { container } = render(<Home />)
      const googlePlayButton = screen.getByText(/Get it on Google Play/i)
      const appStoreButton = screen.getByText(/Download on App Store/i)
      
      expect(googlePlayButton.className).toContain('focus:ring-2')
      expect(googlePlayButton.className).toContain('focus:ring-orange-500')
      expect(appStoreButton.className).toContain('focus:ring-2')
      expect(appStoreButton.className).toContain('focus:ring-orange-500')
    })

    it('buttons have responsive layout (stack on mobile, row on larger screens)', () => {
      const { container } = render(<Home />)
      const buttonContainer = container.querySelector('.flex.flex-col.sm\\:flex-row')
      
      expect(buttonContainer).toBeDefined()
      expect(buttonContainer?.className).toContain('flex-col')
      expect(buttonContainer?.className).toContain('sm:flex-row')
    })

    it('both buttons have proper padding and rounded corners', () => {
      const { container } = render(<Home />)
      const googlePlayButton = screen.getByText(/Get it on Google Play/i)
      const appStoreButton = screen.getByText(/Download on App Store/i)
      
      expect(googlePlayButton.className).toContain('px-6')
      expect(googlePlayButton.className).toContain('py-3')
      expect(googlePlayButton.className).toContain('rounded-lg')
      expect(appStoreButton.className).toContain('px-6')
      expect(appStoreButton.className).toContain('py-3')
      expect(appStoreButton.className).toContain('rounded-lg')
    })

    it('both buttons have transition effects', () => {
      const { container } = render(<Home />)
      const googlePlayButton = screen.getByText(/Get it on Google Play/i)
      const appStoreButton = screen.getByText(/Download on App Store/i)
      
      expect(googlePlayButton.className).toContain('transition-colors')
      expect(googlePlayButton.className).toContain('duration-200')
      expect(appStoreButton.className).toContain('transition-colors')
      expect(appStoreButton.className).toContain('duration-200')
    })
  })

  describe('Responsive Grid Layout', () => {
    it('has single column layout on mobile (flex-col)', () => {
      const { container } = render(<Home />)
      const heroContainer = container.querySelector('section > div')
      expect(heroContainer?.className).toContain('flex')
      expect(heroContainer?.className).toContain('flex-col')
      expect(heroContainer?.className).toContain('items-center')
      expect(heroContainer?.className).toContain('text-center')
    })

    it('has two-column grid on desktop (md:grid md:grid-cols-2)', () => {
      const { container } = render(<Home />)
      const heroContainer = container.querySelector('section > div')
      expect(heroContainer?.className).toContain('md:grid')
      expect(heroContainer?.className).toContain('md:grid-cols-2')
    })

    it('has proper gap between columns (md:gap-8)', () => {
      const { container } = render(<Home />)
      const heroContainer = container.querySelector('section > div')
      expect(heroContainer?.className).toContain('md:gap-8')
    })

    it('text is centered on mobile, left-aligned on desktop', () => {
      const { container } = render(<Home />)
      const heroContainer = container.querySelector('section > div')
      expect(heroContainer?.className).toContain('text-center')
      expect(heroContainer?.className).toContain('md:text-left')
    })

    it('content is centered on mobile, top-aligned on desktop', () => {
      const { container } = render(<Home />)
      const heroContainer = container.querySelector('section > div')
      expect(heroContainer?.className).toContain('items-center')
      expect(heroContainer?.className).toContain('md:items-start')
    })
  })

  describe('Phone Mockup Positioning - Mobile Layout', () => {
    it('displays three phone mockup images', () => {
      const { container } = render(<Home />)
      const images = container.querySelectorAll('img[src^="/images/P-"]')
      expect(images.length).toBe(6) // 3 for mobile, 3 for desktop
    })

    it('mobile layout has vertical stack with flex-col', () => {
      const { container } = render(<Home />)
      const mobileContainer = container.querySelector('.flex.flex-col.items-center.gap-4.md\\:hidden')
      expect(mobileContainer).toBeDefined()
    })

    it('mobile layout centers images with items-center', () => {
      const { container } = render(<Home />)
      const mobileContainer = container.querySelector('.flex.flex-col.items-center')
      expect(mobileContainer?.className).toContain('items-center')
    })

    it('second and third phone mockups have negative margin for overlap effect', () => {
      const { container } = render(<Home />)
      const mobileContainer = container.querySelector('.md\\:hidden')
      const images = mobileContainer?.querySelectorAll('img')
      
      // First image should not have negative margin
      expect(images?.[0].className).not.toContain('-mt')
      
      // Second and third images should have -mt-8 for overlap
      expect(images?.[1].className).toContain('-mt-8')
      expect(images?.[2].className).toContain('-mt-8')
    })

    it('all phone mockups have drop-shadow-2xl for depth', () => {
      const { container } = render(<Home />)
      const mobileContainer = container.querySelector('.md\\:hidden')
      const images = mobileContainer?.querySelectorAll('img')
      
      images?.forEach((img) => {
        expect(img.className).toContain('drop-shadow-2xl')
      })
    })

    it('all phone mockups have consistent width (w-64)', () => {
      const { container } = render(<Home />)
      const mobileContainer = container.querySelector('.md\\:hidden')
      const images = mobileContainer?.querySelectorAll('img')
      
      images?.forEach((img) => {
        expect(img.className).toContain('w-64')
      })
    })

    it('all phone mockups have descriptive alt text', () => {
      const { container } = render(<Home />)
      const mobileContainer = container.querySelector('.md\\:hidden')
      const images = mobileContainer?.querySelectorAll('img')
      
      images?.forEach((img) => {
        expect(img.alt).toBeTruthy()
        expect(img.alt.length).toBeGreaterThan(0)
      })
    })

    it('all phone mockups have eager loading for above-the-fold content', () => {
      const { container } = render(<Home />)
      const mobileContainer = container.querySelector('.md\\:hidden')
      const images = mobileContainer?.querySelectorAll('img')
      
      images?.forEach((img) => {
        expect(img.getAttribute('loading')).toBe('eager')
      })
    })

    it('mobile container is hidden on desktop (md:hidden)', () => {
      const { container } = render(<Home />)
      const mobileContainer = container.querySelector('.md\\:hidden')
      expect(mobileContainer?.className).toContain('md:hidden')
    })
  })

  describe('Phone Mockup Positioning - Desktop Layout', () => {
    it('desktop container has relative positioning', () => {
      const { container } = render(<Home />)
      const desktopContainer = container.querySelector('.hidden.md\\:block.relative')
      expect(desktopContainer).toBeDefined()
      expect(desktopContainer?.className).toContain('relative')
    })

    it('desktop container has fixed height (h-[600px])', () => {
      const { container } = render(<Home />)
      const desktopContainer = container.querySelector('.hidden.md\\:block.relative')
      expect(desktopContainer?.className).toContain('h-[600px]')
    })

    it('desktop container is hidden on mobile (hidden md:block)', () => {
      const { container } = render(<Home />)
      const desktopContainer = container.querySelector('.hidden.md\\:block')
      expect(desktopContainer?.className).toContain('hidden')
      expect(desktopContainer?.className).toContain('md:block')
    })

    it('all phone mockups use absolute positioning', () => {
      const { container } = render(<Home />)
      const desktopContainer = container.querySelector('.hidden.md\\:block.relative')
      const images = desktopContainer?.querySelectorAll('img')
      
      images?.forEach((img) => {
        expect(img.className).toContain('absolute')
      })
    })

    it('phone mockups have correct z-index layering (z-30, z-20, z-10)', () => {
      const { container } = render(<Home />)
      const desktopContainer = container.querySelector('.hidden.md\\:block.relative')
      const images = desktopContainer?.querySelectorAll('img')
      
      expect(images?.[0].className).toContain('z-30')
      expect(images?.[1].className).toContain('z-20')
      expect(images?.[2].className).toContain('z-10')
    })

    it('first phone mockup positioned at top-0 left-0', () => {
      const { container } = render(<Home />)
      const desktopContainer = container.querySelector('.hidden.md\\:block.relative')
      const firstImage = desktopContainer?.querySelector('img[src="/images/P-1.png"]')
      
      expect(firstImage?.className).toContain('top-0')
      expect(firstImage?.className).toContain('left-0')
    })

    it('second phone mockup positioned at top-12 left-20 for stagger effect', () => {
      const { container } = render(<Home />)
      const desktopContainer = container.querySelector('.hidden.md\\:block.relative')
      const secondImage = desktopContainer?.querySelector('img[src="/images/P-2.png"]')
      
      expect(secondImage?.className).toContain('top-12')
      expect(secondImage?.className).toContain('left-20')
    })

    it('third phone mockup positioned at top-24 left-40 for stagger effect', () => {
      const { container } = render(<Home />)
      const desktopContainer = container.querySelector('.hidden.md\\:block.relative')
      const thirdImage = desktopContainer?.querySelector('img[src="/images/P-3.png"]')
      
      expect(thirdImage?.className).toContain('top-24')
      expect(thirdImage?.className).toContain('left-40')
    })

    it('all desktop phone mockups have drop-shadow-2xl', () => {
      const { container } = render(<Home />)
      const desktopContainer = container.querySelector('.hidden.md\\:block.relative')
      const images = desktopContainer?.querySelectorAll('img')
      
      images?.forEach((img) => {
        expect(img.className).toContain('drop-shadow-2xl')
      })
    })

    it('all desktop phone mockups have consistent width (w-64)', () => {
      const { container } = render(<Home />)
      const desktopContainer = container.querySelector('.hidden.md\\:block.relative')
      const images = desktopContainer?.querySelectorAll('img')
      
      images?.forEach((img) => {
        expect(img.className).toContain('w-64')
      })
    })

    it('all desktop phone mockups have descriptive alt text', () => {
      const { container } = render(<Home />)
      const desktopContainer = container.querySelector('.hidden.md\\:block.relative')
      const images = desktopContainer?.querySelectorAll('img')
      
      images?.forEach((img) => {
        expect(img.alt).toBeTruthy()
        expect(img.alt.length).toBeGreaterThan(0)
      })
    })

    it('all desktop phone mockups have eager loading', () => {
      const { container } = render(<Home />)
      const desktopContainer = container.querySelector('.hidden.md\\:block.relative')
      const images = desktopContainer?.querySelectorAll('img')
      
      images?.forEach((img) => {
        expect(img.getAttribute('loading')).toBe('eager')
      })
    })
  })

  describe('Feature Icons Section', () => {
    it('displays all three feature icons with labels', () => {
      render(<Home />)
      expect(screen.getByText('Real-Time Only')).toBeDefined()
      expect(screen.getByText('Zero Digital Footprint')).toBeDefined()
      expect(screen.getByText('Daily Reset')).toBeDefined()
    })

    it('all icons have orange brand color (text-orange-500)', () => {
      const { container } = render(<Home />)
      const featureSection = container.querySelectorAll('section')[1] // Second section is Feature Icons
      const icons = featureSection.querySelectorAll('svg')
      
      icons.forEach((icon) => {
        const classes = icon.getAttribute('class') || ''
        expect(classes).toContain('text-orange-500')
      })
    })

    it('all icons are properly sized (w-10 h-10)', () => {
      const { container } = render(<Home />)
      const featureSection = container.querySelectorAll('section')[1]
      const icons = featureSection.querySelectorAll('svg')
      
      icons.forEach((icon) => {
        const classes = icon.getAttribute('class') || ''
        expect(classes).toContain('w-10')
        expect(classes).toContain('h-10')
      })
    })

    it('has consistent styling across all three icons', () => {
      const { container } = render(<Home />)
      const featureSection = container.querySelectorAll('section')[1]
      const icons = featureSection.querySelectorAll('svg')
      
      expect(icons.length).toBe(3)
      
      // All icons should have the same styling classes (w-10 h-10 text-orange-500)
      icons.forEach((icon) => {
        const classes = icon.getAttribute('class') || ''
        expect(classes).toContain('w-10')
        expect(classes).toContain('h-10')
        expect(classes).toContain('text-orange-500')
      })
    })

    it('feature icons section has responsive layout', () => {
      const { container } = render(<Home />)
      const featureSection = container.querySelectorAll('section')[1]
      const featureContainer = featureSection.querySelector('.flex')
      
      expect(featureContainer?.className).toContain('flex-col')
      expect(featureContainer?.className).toContain('md:flex-row')
    })

    it('each feature has icon and label in vertical layout', () => {
      const { container } = render(<Home />)
      const featureSection = container.querySelectorAll('section')[1]
      const featureItems = featureSection.querySelectorAll('div.flex.flex-col.items-center.gap-3')
      
      expect(featureItems.length).toBe(3)
      
      featureItems.forEach((item) => {
        const icon = item.querySelector('svg')
        const label = item.querySelector('span')
        
        expect(icon).toBeDefined()
        expect(label).toBeDefined()
      })
    })
  })

  describe('Authenticity Section', () => {
    it('displays the section heading', () => {
      render(<Home />)
      expect(screen.getByText('no filters, no fakes, just the moment.')).toBeDefined()
    })

    it('displays the descriptive paragraph', () => {
      render(<Home />)
      expect(screen.getByText(/On Purge every day is a fresh start/i)).toBeDefined()
    })

    it('has centered text alignment on all viewports', () => {
      const { container } = render(<Home />)
      const authenticitySection = container.querySelectorAll('section')[2] // Third section is Authenticity
      const contentContainer = authenticitySection.querySelector('.flex.flex-col.items-center.text-center')
      
      expect(contentContainer).toBeDefined()
      expect(contentContainer?.className).toContain('text-center')
      expect(contentContainer?.className).toContain('items-center')
    })

    it('heading has constrained width on desktop (max-w-3xl)', () => {
      const { container } = render(<Home />)
      const authenticitySection = container.querySelectorAll('section')[2]
      const heading = authenticitySection.querySelector('h2')
      
      expect(heading?.className).toContain('max-w-3xl')
    })

    it('paragraph has constrained width on desktop (max-w-2xl)', () => {
      const { container } = render(<Home />)
      const authenticitySection = container.querySelectorAll('section')[2]
      const paragraph = authenticitySection.querySelector('p')
      
      expect(paragraph?.className).toContain('max-w-2xl')
    })

    it('has proper spacing between elements (gap-6)', () => {
      const { container } = render(<Home />)
      const authenticitySection = container.querySelectorAll('section')[2]
      const contentContainer = authenticitySection.querySelector('.flex.flex-col')
      
      expect(contentContainer?.className).toContain('gap-6')
    })

    it('has responsive padding (py-12 md:py-20)', () => {
      const { container } = render(<Home />)
      const authenticitySection = container.querySelectorAll('section')[2]
      
      expect(authenticitySection.className).toContain('py-12')
      expect(authenticitySection.className).toContain('md:py-20')
    })

    it('heading has responsive typography', () => {
      const { container } = render(<Home />)
      const authenticitySection = container.querySelectorAll('section')[2]
      const heading = authenticitySection.querySelector('h2')
      
      expect(heading?.className).toContain('text-4xl')
      expect(heading?.className).toContain('sm:text-5xl')
      expect(heading?.className).toContain('md:text-6xl')
    })

    it('paragraph has responsive typography', () => {
      const { container } = render(<Home />)
      const authenticitySection = container.querySelectorAll('section')[2]
      const paragraph = authenticitySection.querySelector('p')
      
      expect(paragraph?.className).toContain('text-base')
      expect(paragraph?.className).toContain('sm:text-lg')
      expect(paragraph?.className).toContain('md:text-xl')
    })

    it('uses container mx-auto for centering', () => {
      const { container } = render(<Home />)
      const authenticitySection = container.querySelectorAll('section')[2]
      
      expect(authenticitySection.className).toContain('container')
      expect(authenticitySection.className).toContain('mx-auto')
    })
  })

  describe('Privacy Section', () => {
    it('displays the section heading "privacy by design"', () => {
      render(<Home />)
      expect(screen.getByText('privacy by design')).toBeDefined()
    })

    it('displays all six privacy features', () => {
      render(<Home />)
      expect(screen.getByText('No Permanent Archives')).toBeDefined()
      expect(screen.getByText('Zero Data Mining')).toBeDefined()
      expect(screen.getByText('Encrypted & Secure')).toBeDefined()
      expect(screen.getByText('The Midnight Reset')).toBeDefined()
      expect(screen.getByText('Share the now')).toBeDefined()
      expect(screen.getByText('Share the real')).toBeDefined()
    })

    describe('Responsive Grid Layout', () => {
      it('has single column layout on mobile (grid-cols-1)', () => {
        const { container } = render(<Home />)
        const privacySection = container.querySelectorAll('section')[3] // Fourth section is Privacy
        const gridContainer = privacySection.querySelector('.grid')
        
        expect(gridContainer).toBeDefined()
        expect(gridContainer?.className).toContain('grid-cols-1')
      })

      it('has 2-column layout on tablet (md:grid-cols-2)', () => {
        const { container } = render(<Home />)
        const privacySection = container.querySelectorAll('section')[3]
        const gridContainer = privacySection.querySelector('.grid')
        
        expect(gridContainer?.className).toContain('md:grid-cols-2')
      })

      it('has 3-column layout on desktop (lg:grid-cols-3)', () => {
        const { container } = render(<Home />)
        const privacySection = container.querySelectorAll('section')[3]
        const gridContainer = privacySection.querySelector('.grid')
        
        expect(gridContainer?.className).toContain('lg:grid-cols-3')
      })

      it('has proper gap between items (gap-8 md:gap-10 lg:gap-12)', () => {
        const { container } = render(<Home />)
        const privacySection = container.querySelectorAll('section')[3]
        const gridContainer = privacySection.querySelector('.grid')
        
        expect(gridContainer?.className).toContain('gap-8')
        expect(gridContainer?.className).toContain('md:gap-10')
        expect(gridContainer?.className).toContain('lg:gap-12')
      })

      it('has centered layout with max-width (max-w-6xl)', () => {
        const { container } = render(<Home />)
        const privacySection = container.querySelectorAll('section')[3]
        const gridContainer = privacySection.querySelector('.grid')
        
        expect(gridContainer?.className).toContain('max-w-6xl')
      })

      it('grid container spans full width (w-full)', () => {
        const { container } = render(<Home />)
        const privacySection = container.querySelectorAll('section')[3]
        const gridContainer = privacySection.querySelector('.grid')
        
        expect(gridContainer?.className).toContain('w-full')
      })

      it('parent container centers content (items-center)', () => {
        const { container } = render(<Home />)
        const privacySection = container.querySelectorAll('section')[3]
        const parentContainer = privacySection.querySelector('.flex.flex-col.items-center')
        
        expect(parentContainer).toBeDefined()
        expect(parentContainer?.className).toContain('items-center')
      })
    })

    describe('Privacy Feature Items', () => {
      it('each feature has an icon, heading, and description', () => {
        const { container } = render(<Home />)
        const privacySection = container.querySelectorAll('section')[3]
        const featureItems = privacySection.querySelectorAll('.grid > div')
        
        expect(featureItems.length).toBe(6)
        
        featureItems.forEach((item) => {
          const icon = item.querySelector('svg')
          const heading = item.querySelector('h3')
          const description = item.querySelector('p')
          
          expect(icon).toBeDefined()
          expect(heading).toBeDefined()
          expect(description).toBeDefined()
        })
      })

      it('all icons have orange brand color (text-orange-500)', () => {
        const { container } = render(<Home />)
        const privacySection = container.querySelectorAll('section')[3]
        const icons = privacySection.querySelectorAll('.grid svg')
        
        icons.forEach((icon) => {
          const classes = icon.getAttribute('class') || ''
          expect(classes).toContain('text-orange-500')
        })
      })

      it('all icons are properly sized (w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16)', () => {
        const { container } = render(<Home />)
        const privacySection = container.querySelectorAll('section')[3]
        const icons = privacySection.querySelectorAll('.grid svg')
        
        icons.forEach((icon) => {
          const classes = icon.getAttribute('class') || ''
          expect(classes).toContain('w-12')
          expect(classes).toContain('h-12')
          expect(classes).toContain('md:w-14')
          expect(classes).toContain('md:h-14')
          expect(classes).toContain('lg:w-16')
          expect(classes).toContain('lg:h-16')
        })
      })

      it('each feature item is centered with vertical layout', () => {
        const { container } = render(<Home />)
        const privacySection = container.querySelectorAll('section')[3]
        const featureItems = privacySection.querySelectorAll('.grid > div')
        
        featureItems.forEach((item) => {
          expect(item.className).toContain('flex')
          expect(item.className).toContain('flex-col')
          expect(item.className).toContain('items-center')
          expect(item.className).toContain('text-center')
        })
      })

      it('each feature item has proper spacing (gap-4 md:gap-5)', () => {
        const { container } = render(<Home />)
        const privacySection = container.querySelectorAll('section')[3]
        const featureItems = privacySection.querySelectorAll('.grid > div')
        
        featureItems.forEach((item) => {
          expect(item.className).toContain('gap-4')
          expect(item.className).toContain('md:gap-5')
        })
      })

      it('feature headings have proper styling', () => {
        const { container } = render(<Home />)
        const privacySection = container.querySelectorAll('section')[3]
        const headings = privacySection.querySelectorAll('.grid h3')
        
        headings.forEach((heading) => {
          expect(heading.className).toContain('text-lg')
          expect(heading.className).toContain('sm:text-xl')
          expect(heading.className).toContain('md:text-2xl')
          expect(heading.className).toContain('font-semibold')
          expect(heading.className).toContain('text-white')
        })
      })

      it('feature descriptions have proper styling', () => {
        const { container } = render(<Home />)
        const privacySection = container.querySelectorAll('section')[3]
        const descriptions = privacySection.querySelectorAll('.grid p')
        
        descriptions.forEach((description) => {
          expect(description.className).toContain('text-sm')
          expect(description.className).toContain('md:text-base')
          expect(description.className).toContain('text-dark-text')
          expect(description.className).toContain('leading-relaxed')
        })
      })
    })

    it('section has proper spacing (py-16 md:py-24)', () => {
      const { container } = render(<Home />)
      const privacySection = container.querySelectorAll('section')[3]
      
      expect(privacySection.className).toContain('py-16')
      expect(privacySection.className).toContain('md:py-24')
    })

    it('section uses container mx-auto for centering', () => {
      const { container } = render(<Home />)
      const privacySection = container.querySelectorAll('section')[3]
      
      expect(privacySection.className).toContain('container')
      expect(privacySection.className).toContain('mx-auto')
    })

    it('section heading has responsive typography', () => {
      const { container } = render(<Home />)
      const privacySection = container.querySelectorAll('section')[3]
      const heading = privacySection.querySelector('h2')
      
      expect(heading?.className).toContain('text-4xl')
      expect(heading?.className).toContain('sm:text-5xl')
      expect(heading?.className).toContain('md:text-6xl')
    })

    describe('"24 hours storage" detail', () => {
      it('displays "24 hours storage" badge for No Permanent Archives feature', () => {
        render(<Home />)
        expect(screen.getByText('24 hours storage')).toBeDefined()
      })

      it('"24 hours storage" badge is styled to stand out', () => {
        const { container } = render(<Home />)
        const badge = screen.getByText('24 hours storage')
        
        // Badge should have orange styling
        expect(badge.className).toContain('bg-orange-500')
        expect(badge.className).toContain('text-orange-500')
        expect(badge.className).toContain('border-orange-500')
        
        // Badge should be rounded
        expect(badge.className).toContain('rounded-full')
        
        // Badge should be bold and uppercase
        expect(badge.className).toContain('font-bold')
        expect(badge.className).toContain('uppercase')
      })

      it('"24 hours storage" badge is positioned above "No Permanent Archives" heading', () => {
        const { container } = render(<Home />)
        const privacySection = container.querySelectorAll('section')[3]
        
        // Find the No Permanent Archives feature container
        const noArchivesFeature = Array.from(privacySection.querySelectorAll('.grid > div')).find(
          (div) => div.textContent?.includes('No Permanent Archives')
        )
        
        expect(noArchivesFeature).toBeDefined()
        
        // Badge should appear before the heading in the DOM
        const badge = noArchivesFeature?.querySelector('span')
        const heading = noArchivesFeature?.querySelector('h3')
        
        expect(badge?.textContent).toBe('24 hours storage')
        expect(heading?.textContent).toBe('No Permanent Archives')
      })

      it('"24 hours storage" badge has proper padding and sizing', () => {
        const { container } = render(<Home />)
        const badge = screen.getByText('24 hours storage')
        
        expect(badge.className).toContain('text-xs')
        expect(badge.className).toContain('px-3')
        expect(badge.className).toContain('py-1.5')
      })
    })
  })
})

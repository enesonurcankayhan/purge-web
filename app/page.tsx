export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm">
        <div className="container mx-auto px-6 lg:px-12" style={{ paddingTop: '60px', paddingBottom: '20px' }}>
          <div className="font-semibold text-[#FB8500]" style={{ fontSize: '75px', letterSpacing: '-0.09em' }}>Purge</div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-48 pb-16 md:pt-56 md:pb-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Text Content */}
            <div className="space-y-8">
              <h1 className="font-bold" style={{ fontSize: '107px', letterSpacing: '-0.09em', lineHeight: '1' }}>
                <span className="inline-block bg-[#FB8500] px-2 text-white">yesterday,</span><br />
                <span className="text-[#FB8500]">is gone.</span>
              </h1>
              
              <p className="text-[#909090] leading-relaxed max-w-md" style={{ fontSize: '23px', letterSpacing: '-0.09em' }}>
                &quot;No profiles to curate, no old photos to hide. Just you. By midnight, it&apos;s all history.&quot;
              </p>

              {/* App Store Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#" className="inline-flex items-center justify-center gap-2 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                  </svg>
                  <span className="text-sm font-medium">Google Play</span>
                </a>
                <a href="#" className="inline-flex items-center justify-center gap-2 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z"/>
                  </svg>
                  <span className="text-sm font-medium">App Store</span>
                </a>
              </div>

              {/* Feature Icons */}
              <div className="flex flex-wrap items-center gap-8 pt-4">
                <div className="flex flex-col items-center gap-2">
                  <img src="/images/Group 2.png" alt="Real-Time Only" className="h-[77px] w-auto" />
                </div>
                <div className="flex flex-col items-center gap-2">
                  <img src="/images/Group 3.png" alt="Zero Digital Footprint" className="h-[77px] w-auto" />
                </div>
                <div className="flex flex-col items-center gap-2">
                  <img src="/images/Group 4.png" alt="Daily Reset" className="h-[77px] w-auto" />
                </div>
              </div>
            </div>

            {/* Right: Phone Mockups */}
            <div className="relative h-[500px] md:h-[650px]">
              {/* Mobile: Vertical Stack */}
              <div className="md:hidden flex flex-col items-center">
                <img
                  src="/images/P-1.png"
                  alt="Purge app interface"
                  width={451}
                  height={525}
                  className="max-w-[85vw] drop-shadow-2xl"
                />
                <img
                  src="/images/P-2.png"
                  alt="Purge app interface"
                  width={425}
                  height={519}
                  className="max-w-[85vw] drop-shadow-2xl -mt-16"
                />
                <img
                  src="/images/P-3.png"
                  alt="Purge app interface"
                  width={402}
                  height={487}
                  className="max-w-[85vw] drop-shadow-2xl -mt-16"
                />
              </div>

              {/* Desktop: Overlapping Absolute Positioning */}
              <div className="hidden md:block relative w-full h-full">
                <img
                  src="/images/P-1.png"
                  alt="Purge app interface"
                  width={451}
                  height={525}
                  className="absolute top-0 left-0 drop-shadow-2xl z-30 transform rotate-[-8deg]"
                />
                <img
                  src="/images/P-2.png"
                  alt="Purge app interface"
                  width={425}
                  height={519}
                  className="absolute top-12 left-20 lg:left-28 drop-shadow-2xl z-20 transform rotate-[-2deg]"
                />
                <img
                  src="/images/P-3.png"
                  alt="Purge app interface"
                  width={402}
                  height={487}
                  className="absolute top-24 left-40 lg:left-56 drop-shadow-2xl z-10 transform rotate-[4deg]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Middle Section with Phone Mockups */}
      <section className="pt-0 pb-8 md:pt-0 md:pb-12 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Phone Mockups */}
            <div className="relative h-[400px] md:h-[600px] overflow-visible">
              <div className="relative w-full h-full overflow-visible">
                <img
                  src="/images/Group 5.png"
                  alt="Purge app interface"
                  width={343}
                  height={482}
                  className="absolute"
                  style={{ 
                    top: '50px', 
                    left: '270px',
                    filter: 'drop-shadow(0 25px 25px rgb(0 0 0 / 0.15))'
                  }}
                />
                <img
                  src="/images/Group 6.png"
                  alt="Purge app interface"
                  width={392}
                  height={583}
                  className="absolute"
                  style={{ 
                    top: '0px', 
                    left: '66px',
                    filter: 'drop-shadow(0 25px 25px rgb(0 0 0 / 0.15))'
                  }}
                />
              </div>
            </div>

            {/* Right: Text Content */}
            <div className="space-y-6">
              <h2 className="font-bold text-center" style={{ fontSize: '51px', letterSpacing: '-0.09em', lineHeight: '1' }}>
                <span className="inline-block bg-[#FB8500] px-2 text-white">no filters, no fakes,</span><br />
                <span className="text-[#FB8500]">just the moment.</span>
              </h2>
              <p className="text-center font-normal" style={{ fontSize: '21px', letterSpacing: '-0.09em', lineHeight: '1' }}>
                On Purge, every day is a fresh start. Every morning, the noise disappears, leaving only the real you. What are you up to today? Capture it, share it, and join the flow. Remember: everything is temporary, and that&apos;s the beauty of it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section className="py-20 md:py-32 relative">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex gap-4 items-start">
            {/* Left: Vertical Privacy Text */}
            <div className="relative flex-shrink-0">
              <h2 className="font-bold text-[#FB8500] absolute" style={{ fontSize: '174px', letterSpacing: '-0.09em', lineHeight: '1', top: '0px', left: '0px', opacity: 1 }}>
                pri<br />va<br />cy
              </h2>
              <h2 className="font-bold text-[#FB8500] absolute" style={{ fontSize: '174px', letterSpacing: '-0.09em', lineHeight: '1', top: '0px', left: '26px', opacity: 0.17 }}>
                pri<br />va<br />cy
              </h2>
              <h2 className="font-bold text-[#FB8500] absolute" style={{ fontSize: '174px', letterSpacing: '-0.09em', lineHeight: '1', top: '0px', left: '65px', opacity: 0.05 }}>
                pri<br />va<br />cy
              </h2>
              <div style={{ width: '250px', height: '500px' }}></div>
            </div>

            {/* Right: Content */}
            <div className="space-y-6 max-w-2xl" style={{ marginLeft: '20px', marginRight: '20px' }}>
              <p className="font-semibold text-[#909090]" style={{ fontSize: '28px', letterSpacing: '-0.09em', lineHeight: '1.2' }}>
                privacy by design.
              </p>
              
              <p className="font-medium text-[#909090]" style={{ fontSize: '21px', letterSpacing: '-0.09em', lineHeight: '1.4' }}>
                your moments belong to you, not to our servers.
              </p>
              
              <p className="font-medium text-[#909090]" style={{ fontSize: '21px', letterSpacing: '-0.09em', lineHeight: '1.4' }}>
                &quot;On Purge, we believe that privacy isn&apos;t just a setting—it&apos;s the foundation of everything we do. Our system is built on one core principle: ephemeral storage.&quot;
              </p>

              {/* Privacy Features */}
              <div className="space-y-4 text-left">
                <p className="font-medium text-[#909090]" style={{ fontSize: '21px', letterSpacing: '-0.09em', lineHeight: '1.4' }}>
                  <span className="font-bold">No Permanent Archives:</span> Every photo you capture vanishes from our database and storage 24 hours after it&apos;s shared. We don&apos;t build a digital museum of your life.
                </p>

                <p className="font-medium text-[#909090]" style={{ fontSize: '21px', letterSpacing: '-0.09em', lineHeight: '1.4' }}>
                  <span className="font-bold">Zero Data Mining:</span> We don&apos;t track your every move or sell your habits to advertisers.
                </p>

                <p className="font-medium text-[#909090]" style={{ fontSize: '21px', letterSpacing: '-0.09em', lineHeight: '1.4' }}>
                  <span className="font-bold">Encrypted & Secure:</span> While your photos are live for those 24 hours, they are stored with industry-standard encryption, ensuring only the community sees what you want them to see.
                </p>

                <p className="font-medium text-[#909090]" style={{ fontSize: '21px', letterSpacing: '-0.09em', lineHeight: '1.4' }}>
                  <span className="font-bold">The Midnight Reset:</span> When the clock strikes twelve, we wipe the slate clean. No history, no digital footprint, no regrets.
                </p>

                <p className="font-medium text-[#909090] pt-4" style={{ fontSize: '21px', letterSpacing: '-0.09em', lineHeight: '1.4' }}>
                  Share the raw. Share the real. We&apos;ll handle the vanishing act.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-200">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © 2024 Purge. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-gray-500 hover:text-[#FF6B35] transition-colors">Privacy</a>
              <a href="#" className="text-sm text-gray-500 hover:text-[#FF6B35] transition-colors">How it Works</a>
              <a href="#" className="text-sm text-gray-500 hover:text-[#FF6B35] transition-colors">Download</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

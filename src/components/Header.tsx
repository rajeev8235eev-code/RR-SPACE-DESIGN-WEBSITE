import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Construction', href: '#construction' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#consultation' },
];

export function Header({ onBookClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileAction = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#F5F5F2]/95 backdrop-blur-md border-[#DCDBD4]'
          : 'bg-[#F5F5F2] border-[#DCDBD4]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="text-[16px] font-semibold tracking-[0.12em] text-[#141517] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F3A34]"
        >
          RR SPACE DESIGN
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#52565E]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#141517] border-b border-transparent hover:border-[#141517] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F3A34]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium text-[#F5F5F2] bg-[#1F3A34] hover:bg-[#172B27] transition-colors duration-150 rounded-[4px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F3A34]"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#141517] hover:bg-[#ECECE7] rounded-[4px] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#DCDBD4] bg-[#F5F5F2] px-6 py-5"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center min-h-[44px] text-[15px] font-medium text-[#141517] border-b border-[#E5E4DE] hover:text-[#1F3A34] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4">
              <button
                type="button"
                onClick={handleMobileAction}
                className="w-full min-h-[44px] px-5 py-2.5 text-[14px] font-medium text-[#F5F5F2] bg-[#1F3A34] hover:bg-[#172B27] rounded-[4px] transition-colors cursor-pointer"
              >
                Book Consultation
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

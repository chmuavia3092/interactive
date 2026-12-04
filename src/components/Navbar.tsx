import {useEffect} from 'react';

export type NavSection = 'Labs' | 'Studio' | 'Openings' | 'Shop' | 'Contact';

interface NavbarProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onSelectSection: (section: NavSection) => void;
  onLogoClick: () => void;
}

const NAV_LINKS: Array<{label: Exclude<NavSection, 'Contact'>; href: string}> = [
  {label: 'Labs', href: '#labs'},
  {label: 'Studio', href: '#studio'},
  {label: 'Openings', href: '#openings'},
  {label: 'Shop', href: '#shop'},
];

export function Navbar({
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  onSelectSection,
  onLogoClick,
}: NavbarProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        onCloseMenu();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen, onCloseMenu]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    section: NavSection,
  ) => {
    e.preventDefault();
    onCloseMenu();
    onSelectSection(section);
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-10 px-5 sm:px-8 py-4 sm:py-5 flex justify-between items-center">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onCloseMenu();
            onLogoClick();
          }}
          className="flex items-center gap-3 text-black hover:opacity-70 transition-opacity"
        >
          <span
            className="text-[21px] sm:text-[26px] tracking-tight text-black whitespace-nowrap"
            style={{fontFamily: 'var(--font-heading)'}}
          >
            Mainframe®
          </span>
          <span
            aria-hidden="true"
            className="text-[25px] sm:text-[30px] text-black select-none leading-none"
            style={{letterSpacing: '-0.02em'}}
          >
            ✳︎
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center text-[23px] text-black"
        >
          {NAV_LINKS.map((item, index) => (
            <span key={item.label} className="inline-flex items-center">
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.label)}
                className="hover:opacity-60 transition-opacity whitespace-nowrap"
              >
                {item.label}
              </a>
              {index < NAV_LINKS.length - 1 && (
                <span aria-hidden="true" className="whitespace-pre">
                  {', '}
                </span>
              )}
            </span>
          ))}
        </nav>

        <a
          href="#contact"
          onClick={(e) => handleNavClick(e, 'Contact')}
          className="hidden md:inline-block text-[23px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity whitespace-nowrap"
        >
          Get in touch
        </a>

        <button
          type="button"
          onClick={onToggleMenu}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="md:hidden flex flex-col justify-center items-center gap-[5px] p-2 -mr-2 cursor-pointer"
        >
          <span
            className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
              menuOpen ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
              menuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
              menuOpen ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>
      </header>

      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[9] bg-white/95 backdrop-blur-md flex flex-col justify-center items-start px-8 gap-8 md:hidden transition-opacity duration-300 ${
          menuOpen ? 'opacity-100' : 'opacity-0'
        }`}
        style={{pointerEvents: menuOpen ? 'auto' : 'none'}}
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={(e) => handleNavClick(e, item.label)}
            className="text-[32px] font-medium text-black hover:opacity-60 transition-opacity"
          >
            {item.label}
          </a>
        ))}
        <a
          href="#contact"
          tabIndex={menuOpen ? 0 : -1}
          onClick={(e) => handleNavClick(e, 'Contact')}
          className="text-[32px] font-medium text-black underline underline-offset-4 hover:opacity-60 transition-opacity"
        >
          Get in touch
        </a>
      </div>
    </>
  );
}

import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'About Us', to: '/#about' },
  { name: 'Pricing', to: '/#pricing' },
  { name: 'Contact', to: '/contact' },
];

// Home page sections ki ids (DOM mein same honi chahiye)
const sectionIds = ['about', 'pricing'];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState('');
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Screen ke upari hisse mein abhi kaunsa section hai
      const line = window.innerHeight * 0.4;
      const current = sectionIds.find((id) => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect && rect.top <= line && rect.bottom > line;
      });
      setSection(current ?? '');
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const activeTo =
    pathname === '/' ? (section ? `/#${section}` : '/') : pathname;

  const handleLinkClick = () => setIsOpen(false);

  return (
    <motion.nav
      layoutRoot
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled || isOpen
          ? 'border-b border-white/10 bg-[#0A0A0A]/90 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className='mx-auto max-w-6xl px-8 lg:px-16'>
        <div className='flex h-20 items-center justify-between'>
          <Link
            to='/'
            aria-label='MedQuel home'
            className='f-display text-lg tracking-tight text-white'
          >
            {/* logo / wordmark goes here */}
          </Link>

          <div className='hidden items-center gap-2 md:flex'>
            {navLinks.map((link) => {
              const isActive = activeTo === link.to;
              return (
                <Link
                  key={link.name}
                  to={link.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`f-body relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#C6F135]'
                      : 'text-white/60 hover:bg-[#C6F135]/10 hover:text-[#C6F135]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId='nav-active-desktop'
                      className='absolute inset-0 rounded-full border border-[#C6F135]/30 bg-[#C6F135]/10'
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className='relative'>{link.name}</span>
                </Link>
              );
            })}

            <Link
              to='/premium'
              aria-current={pathname === '/premium' ? 'page' : undefined}
              className={`f-display ml-2 rounded-full bg-[#C6F135] px-5 py-2 text-xs tracking-wide text-black transition-colors hover:bg-[#d5fb5a] ${
                pathname === '/premium'
                  ? 'ring-2 ring-[#C6F135] ring-offset-2 ring-offset-[#0A0A0A]'
                  : ''
              }`}
            >
              GO PREMIUM
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className='flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#C6F135] md:hidden'
            aria-label='Toggle menu'
            aria-expanded={isOpen}
          >
            {isOpen ? <X className='h-6 w-6' /> : <Menu className='h-6 w-6' />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className='overflow-hidden border-b border-white/10 bg-[#0A0A0A]/95 backdrop-blur-md md:hidden'
          >
            <div className='flex flex-col gap-2 px-8 py-6'>
              {navLinks.map((link) => {
                const isActive = activeTo === link.to;
                return (
                  <Link
                    key={link.name}
                    to={link.to}
                    onClick={handleLinkClick}
                    aria-current={isActive ? 'page' : undefined}
                    className={`f-body rounded-full border px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'border-[#C6F135]/30 bg-[#C6F135]/10 text-[#C6F135]'
                        : 'border-transparent text-white/60 hover:bg-[#C6F135]/10 hover:text-[#C6F135]'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <Link
                to='/premium'
                onClick={handleLinkClick}
                className='f-display mt-2 rounded-full bg-[#C6F135] px-4 py-3 text-center text-sm tracking-wide text-black'
              >
                GO PREMIUM
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
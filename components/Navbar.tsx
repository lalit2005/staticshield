import NextLink from 'next/link';
import { Menu, X } from '@geist-ui/react-icons';
import { useState } from 'react';
import Logo from './Logo';

const LINKS = [
  ['Docs', '/docs'],
  ['Guides', '/with'],
  ['Examples', 'https://github.com/Lalit2005/staticshield-examples'],
  ['Support', '/support'],
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className='fixed inset-x-0 top-0 z-10 border-b border-gray-200 bg-gray-50'>
      <div className='flex items-center justify-around text-gray-700'>
        <NextLink href='/' className='flex items-center select-none'>
          <Logo />
        </NextLink>
        <div className='hidden md:block'>
          {LINKS.map(([name, href]) => (
            <NextLink
              key={name}
              href={href}
              className='px-3 py-2 ml-2 text-black hover:text-gray-700'
            >
              {name}
            </NextLink>
          ))}
        </div>
        <div className='hidden md:block'>
          <NextLink
            href='/login'
            className='px-3 py-2 text-white bg-gray-900 rounded-md shadow-md hover:bg-gray-700'
          >
            Sign Up
          </NextLink>
          <NextLink
            href='/login'
            className='px-3 py-2 ml-2 text-black border border-gray-500 rounded-md shadow bg-warmgray-50 hover:bg-warmgray-100'
          >
            Sign In
          </NextLink>
        </div>
        <button
          type='button'
          className='md:hidden'
          aria-label='Menu'
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
      {isOpen && (
        <div className='bg-white border-t border-gray-200 md:hidden'>
          {[['Sign In', '/login'], ...LINKS].map(([name, href]) => (
            <NextLink
              key={name}
              href={href}
              className='block px-6 py-3 text-left text-blue-600 border-b border-gray-200 hover:bg-blue-100'
            >
              {name}
            </NextLink>
          ))}
        </div>
      )}
    </nav>
  );
}

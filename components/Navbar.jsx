'use client';
import { assets } from '@/assets/assets'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'

const Navbar = ({ isDarkMode, setIsDarkMode }) => {
    const [isScroll, setIsScroll] = useState(false)
    const [mounted, setMounted] = useState(false)
    const sideMenuRef = useRef(null)
    const [active, setActive] = useState('home')
    const [progress, setProgress] = useState(0)

    const openMenu = () => {
        if (sideMenuRef.current) sideMenuRef.current.style.transform = 'translateX(-16rem)'
    }

    const closeMenu = () => {
        if (sideMenuRef.current) sideMenuRef.current.style.transform = 'translateX(0)'
    }

    useEffect(() => {
        setMounted(true)
        const onScroll = () => {
            setIsScroll(window.scrollY > 50)
            const max = document.documentElement.scrollHeight - window.innerHeight
            setProgress(max > 0 ? window.scrollY / max : 0)
            const current = [...document.querySelectorAll('section[id]')]
                .filter((s) => s.getBoundingClientRect().top <= window.innerHeight * 0.4)
                .pop()
            setActive(current ? current.id : 'home')
        }
        window.addEventListener('scroll', onScroll)
        onScroll()
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    // Hydration-safe asset selection
    const themeIcon = mounted ? (isDarkMode ? assets.sun_icon : assets.moon_icon) : assets.moon_icon;
    const menuIcon = mounted ? (isDarkMode ? assets.menu_white : assets.menu_black) : assets.menu_black;
    const closeIcon = mounted ? (isDarkMode ? assets.close_white : assets.close_black) : assets.close_black;

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            /* Changed: dark:bg-background-dark/80 matches your logo charcoal */
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${
                isScroll 
                ? "bg-white/70 backdrop-blur-lg border-b border-gray-200 dark:bg-background-dark/80 dark:border-slate-800 shadow-sm" 
                : "bg-transparent"
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        {/* Changed: Increased size to w-14 (56px) for logo clarity */}
                        <Image src={assets.logo_mark} alt="" width={40} height={40} className='w-10 h-10 object-contain' priority />
                        <span className="font-display text-xl font-extrabold tracking-tight whitespace-nowrap text-slate-900 dark:text-white">
                            mario <span className="text-primary">dev</span>
                        </span>
                    </div>
                    
                    <div className="hidden md:flex items-center gap-8">
                        {['Home', 'About', 'Skills', 'Work', 'Contact'].map((item) => (
                            <a 
                                key={item}
                                className={`text-sm font-medium hover:text-primary transition-colors ${active === item.toLowerCase() ? 'text-primary' : 'text-slate-600 dark:text-slate-300'}`}
                                aria-current={active === item.toLowerCase() ? 'true' : undefined}
                                href={`#${item.toLowerCase()}`}
                            >
                                {item}
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center gap-4">
                        <button onClick={() => setIsDarkMode(prev => !prev)} aria-label="Toggle theme" className="hover:scale-110 transition-transform">
                            <Image loading='eager' src={themeIcon} alt="theme" width={24} height={24} className='w-6 cursor-pointer' />
                        </button>
                        
                        {/* Changed: bg-primary uses the Rocket Orange (#F97316) */}
                        <a className="hidden sm:flex items-center justify-center h-9 px-4 rounded-lg bg-primary hover:bg-primary-dark text-white text-sm font-bold transition-all shadow-lg shadow-primary/20" href="/Okoh-Victor-CV.pdf" target="_blank" rel="noopener noreferrer">
                            Resume
                        </a>

                        <button onClick={openMenu} aria-label="Toggle menu" className="block md:hidden ml-3">
                            <Image loading='eager' src={menuIcon} alt="menu" width={24} height={24} className='w-6 cursor-pointer' />
                        </button>
                    </div>
                </div>
            </div>

            <div aria-hidden="true" className="h-0.5 bg-primary origin-left" style={{ transform: `scaleX(${progress})` }} />

            {/* Mobile Menu */}
            {/* Changed: bg-white and dark:bg-surface-dark for a clean mobile look */}
            <ul ref={sideMenuRef} className="flex md:hidden flex-col gap-6 py-20 px-10 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-white dark:bg-surface-dark transition-transform duration-500 shadow-2xl">
                <div onClick={closeMenu} className="absolute top-6 right-6 cursor-pointer">
                    <Image src={closeIcon} alt="close" width={20} height={20} className='w-5' />
                </div>
                {['Home', 'About', 'Skills', 'Work', 'Contact'].map((item) => (
                    <li key={item}>
                        <a className='text-lg font-medium dark:text-white hover:text-primary transition-colors' onClick={closeMenu} href={`#${item.toLowerCase()}`}>
                            {item}
                        </a>
                    </li>
                ))}
                <li>
                    <a className='text-lg font-medium text-primary' onClick={closeMenu} href="/Okoh-Victor-CV.pdf" target="_blank" rel="noopener noreferrer">
                        Resume
                    </a>
                </li>
            </ul>
        </motion.nav>
    )
}

export default Navbar;
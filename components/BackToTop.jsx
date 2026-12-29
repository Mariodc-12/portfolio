import React, { useEffect, useState } from 'react'

const RADIUS = 27
const LENGTH = 2 * Math.PI * RADIUS

const BackToTop = () => {
    const [show, setShow] = useState(false)
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        const onScroll = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight
            setShow(window.scrollY > 700)
            setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0)
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        onScroll()
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <button type="button" aria-label="Back to top" title="Back to top"
            onClick={() => window.scrollTo({ top: 0 })}
            className={`group fixed bottom-5 right-5 z-40 w-15 h-15 flex items-center justify-center cursor-pointer rounded-full transition-all duration-300 ${show ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-4 invisible'}`}>
            <svg aria-hidden="true" viewBox="0 0 60 60" className="absolute inset-0 -rotate-90 text-primary">
                <circle cx="30" cy="30" r={RADIUS} fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
                <circle cx="30" cy="30" r={RADIUS} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
                    strokeDasharray={LENGTH} strokeDashoffset={LENGTH * (1 - progress)} />
            </svg>
            <span className="w-11 h-11 flex items-center justify-center rounded-full bg-linear-to-br from-primary to-purple-400 text-white shadow-lg shadow-primary/30 transition-transform duration-300 group-hover:scale-110">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 19V5M5 12l7-7 7 7" />
                </svg>
            </span>
        </button>
    )
}

export default BackToTop

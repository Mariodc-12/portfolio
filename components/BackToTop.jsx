import React, { useEffect, useState } from 'react'

const BackToTop = () => {
    const [show, setShow] = useState(false)

    useEffect(() => {
        const onScroll = () => setShow(window.scrollY > 700)
        window.addEventListener('scroll', onScroll, { passive: true })
        onScroll()
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    if (!show) return null

    return (
        <button type="button" onClick={() => window.scrollTo({ top: 0 })}
            className="fixed bottom-5 right-5 z-40 px-4 py-2 rounded-full text-sm font-bold bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-lg cursor-pointer">
            Back to top
        </button>
    )
}

export default BackToTop

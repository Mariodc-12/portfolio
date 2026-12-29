import React, { useState } from 'react'
import Image from 'next/image'
import { projectData } from '@/assets/assets'
import ButtonBlue from './ButtonBlue'
import ButtonWhite from './ButtonWhite'
import IconMapper from './IconMapper'

const liveNow = ['AgriFlow', 'CDSSync', 'Lyf', 'Citadel of Trained Professionals']
    .map((title) => projectData.find((p) => p.title === title))
    .filter(Boolean)

const Hero = () => {
    const [active, setActive] = useState(0)
    const project = liveNow[active]

    return (
        <section id="home" className="bg-background-light dark:bg-background-dark pt-28 pb-20 lg:pt-36 lg:pb-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.1fr_1fr] gap-14 items-center">
                <div>
                    <p className="text-base font-medium text-slate-600 dark:text-slate-400">
                        Okoh Victor, fullstack developer in Lagos
                    </p>
                    <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.02] text-slate-900 dark:text-white">
                        I build web and mobile products people can use today.
                    </h1>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                        Marketplaces, portals and business websites, from the database to the interface. Computer engineering graduate with 3+ years, 15+ projects and 10+ clients.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <ButtonBlue href="#work">See my work</ButtonBlue>
                        <ButtonWhite href="#contact">Contact me</ButtonWhite>
                    </div>
                </div>

                <div>
                    <a href={project.buttons[0].link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live site`}
                        className="block relative aspect-16/10 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
                        <Image src={project.img} alt={`${project.title} cover`} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                    </a>
                    <ul className="mt-4 grid sm:grid-cols-2 gap-x-6" aria-label="Live products">
                        {liveNow.map((item, i) => (
                            <li key={item.title}>
                                <button type="button" aria-pressed={i === active}
                                    onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
                                    className={`w-full flex items-center justify-between gap-3 py-3 text-left text-sm font-semibold border-t-2 cursor-pointer transition-colors ${i === active ? 'border-primary text-slate-900 dark:text-white' : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'}`}>
                                    <span className="truncate">{item.title}</span>
                                    <IconMapper iconName="arrow_outward" className="shrink-0" />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default Hero

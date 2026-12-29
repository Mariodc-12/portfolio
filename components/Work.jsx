import React, { useState } from 'react'
import Image from 'next/image'
import { projectData } from '../assets/assets'
import IconMapper from './IconMapper'

const filters = ['All', 'Apps', 'Websites', 'Concepts']

const Work = () => {
    const [filter, setFilter] = useState('All')
    const projects = filter === 'All' ? projectData : projectData.filter((p) => p.category === filter)

    return (
        <section id="work" className="py-24 bg-slate-50 dark:bg-[#15202b]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">Featured projects</h2>
                        <p className="mt-3 max-w-xl text-lg text-slate-600 dark:text-slate-400">Open any of them and try it.</p>
                    </div>
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
                        {filters.map((name) => (
                            <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}
                                className={`px-4 py-2 rounded-full text-sm font-semibold border cursor-pointer transition-colors ${filter === name ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white' : 'border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:border-primary'}`}>
                                {name}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-x-8 gap-y-14">
                    {projects.map((project, index) => {
                        const featured = index === 0
                        return (
                            <article key={project.title} className={`group ${featured ? 'md:col-span-2 grid lg:grid-cols-[1.5fr_1fr] gap-6 lg:gap-10 items-center' : ''}`}>
                                <a href={project.buttons[0].link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live site`}
                                    className="block relative aspect-16/10 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
                                    <Image src={project.img} alt={`${project.title} preview`} fill sizes={featured ? '(min-width: 1024px) 60vw, 100vw' : '(min-width: 768px) 50vw, 100vw'} className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                                </a>
                                <div className={featured ? '' : 'mt-5'}>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">{project.type}, {project.year}</p>
                                    <h3 className={`mt-1 font-bold text-slate-900 dark:text-white ${featured ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>{project.title}</h3>
                                    <p className="mt-3 max-w-xl leading-relaxed text-slate-600 dark:text-slate-300">{project.para}</p>
                                    <div className="mt-4 flex gap-6">
                                        {project.buttons.map((btn) => (
                                            <a key={btn.text} href={btn.link} target="_blank" rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white border-b-2 border-primary pb-1 hover:text-primary">
                                                <IconMapper iconName={btn.icon} /> {btn.text}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </article>
                        )
                    })}
                </div>

                <div className="mt-16 text-center">
                    <a className="inline-flex items-center gap-2 font-semibold text-slate-600 dark:text-slate-400 hover:text-primary" href="https://github.com/Mariodc-12" target="_blank" rel="noopener noreferrer">
                        See all projects on GitHub <IconMapper iconName="arrow_outward" />
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Work

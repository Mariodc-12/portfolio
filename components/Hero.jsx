import React from 'react'
import { motion } from 'motion/react'
import ButtonBlue from './ButtonBlue'
import ButtonWhite from './ButtonWhite'

const Hero = () => {
    return (
        <section id="home" className="bg-background-light dark:bg-background-dark pt-28 pb-20 lg:pt-36 lg:pb-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.1fr_1fr] gap-14 items-center">
                <div>
                    <p className="text-base font-semibold text-primary">
                        Okoh Victor, fullstack developer in Lagos
                    </p>
                    <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.02] text-slate-900 dark:text-white">
                        I build <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-purple-400">web and mobile products</span> people can use today.
                    </h1>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">
                        Marketplaces, portals and business websites, from the database to the interface. Computer engineering graduate with 3+ years, 15+ projects and 10+ clients.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <ButtonBlue href="#work">See my work</ButtonBlue>
                        <ButtonWhite href="#contact">Contact me</ButtonWhite>
                    </div>
                </div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                        className="flex-1 relative w-full max-w-[500px] lg:max-w-full"
                    >
                        <div className="relative z-10 p-4 bg-surface/90 backdrop-blur rounded-lg border border-slate-700 shadow-xl">
                            <div className="absolute inset-0 bg-linear-to-tr from-primary/20 to-transparent opacity-60"></div>
                            <div className="flex gap-1.5 mb-3">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                            </div>
                            <div className="space-y-1 font-mono text-xs text-slate-300">
                                <p><span className="text-primary">const</span> developer = {'{'}</p>
                                <p className="pl-4">name: <span className="text-green-400">&apos;Mario&apos;</span>,</p>
                                <p className="pl-4">role: <span className="text-green-400">&apos;Fullstack Dev&apos;</span>,</p>
                                <p className="pl-4">status: <span className="text-blue-400">true</span></p>
                                <p>{'}'}</p>
                            </div>
                        </div>
                        <div className="absolute -top-4 -right-4 w-full h-full rounded-2xl border-2 border-primary/30 -z-10 hidden sm:block"></div>
                    </motion.div>
            </div>
        </section>
    )
}

export default Hero

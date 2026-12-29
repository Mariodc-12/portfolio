import profileImg from "./profileImg.png";
import close_white from "./close-white.png";
import close_black from "./close-black.png";
import code_icon from "./code-icon.png";
import download_icon from "./download-icon.png";
import edu_icon from "./edu-icon.png";
import edu_icon_dark from "./edu-icon-dark.png";
import figma from "./figma.png";
import git from "./git.png";
import mail_icon_dark from "./mail_icon_dark.png";
import mail_icon from "./mail_icon.png";
import menu_white from "./menu-white.png";
import menu_black from "./menu-black.png";
import mongodb from "./mongodb.png";
import moon_icon from "./moon_icon.png";
import logo_light from "./logo_light.png";
import logo_dark from "./logo_dark.png";
import logo_mark from "./logo_mark.png";
import project_icon_dark from "./project-icon-dark.png";
import project_icon from "./project-icon.png";
import sun_icon from "./sun_icon.png";
import vscode from "./vscode.png";
import desktop_mac from "./desktop_mac.png";
import database from "./database.png";
import build from "./build.png";
import sylviaImg from "./sylviastudioImg.png";
import bsfImg from "./bsfImg.png";
import icadImg from "./icadImg.png";
import catholicDiocese from "./catholic-diocese-of-nsukka.png";
import jimmyPasWebsite from "./jimmyPasWebsite.png";

// Project specific images
import kellz from "./kellz.jpg";
import cee_pic from "./cee_pic.jpg";
import senoj_pic from "./senoj_pic.png";
import fresh from "./fresh.jpg";
import agri_flow from "./agri-flow.png";
import cdssync from "./cdssync.png";
import lyf from "./lyf.png";
import aurelia from "./aurelia.png";
import citadel from "./citadel.png";

// 1. THE ASSETS OBJECT
export const assets = {
    profileImg,
    close_white,
    code_icon,
    download_icon,
    edu_icon,
    edu_icon_dark,
    figma,
    git,
    mail_icon_dark,
    mail_icon,
    menu_white,
    menu_black,
    mongodb,
    moon_icon,
    logo_light,
    logo_dark,
    logo_mark,
    project_icon_dark,
    project_icon,
    sun_icon,
    vscode,
    close_black,
    desktop_mac,
    database,
    build,
    sylviaImg,
    bsfImg,
    icadImg,
    catholicDiocese,
    jimmyPasWebsite,
    kellz,
    cee_pic,
    senoj_pic,
    fresh,
    agri_flow,
    cdssync,
    lyf,
    aurelia,
    citadel
};

// 2. THE ABOUT DATA (Ensure 'export' keyword is present)
export const aboutData = {
    title: "About Me",
    para1: "I'm a passionate Fullstack Developer and Computer Engineering graduate based in Lagos, Nigeria. As a member of the Class of 2025, I have a strong foundation in creating dynamic, user-centric web applications and bridging the gap between engineering and design.",
    para2: "My journey started with a curiosity for how systems work—from hardware components to software interfaces. Over time I developed hands-on experience in electronics and system troubleshooting before discovering my passion for frontend development. When I'm not coding, I'm likely chasing a high score on my PlayStation or watching football.",
    location: "Lagos, Nigeria",
    languages: "Igbo, English",
    degree: "B.Eng Computer Engineering",
    mailAdress: "mariodev8601@gmail.com",
};

// 3. SKILLS DATA
export const skillsData = [
    {
        code_icon: desktop_mac,
        title: "Frontend",
        skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "React Native", "TypeScript", "Tailwind CSS"],
    },
    {
        code_icon: database,
        title: "Backend",
        skills: ["Node.js", "Express.js", "NestJS", "PHP", "Prisma", "Supabase", "EJS", "MongoDB", "PostgreSQL", "MySQL"],
    },
    {
        code_icon: build,
        title: "Tools & DevOps",
        skills: ["Git", "GitHub", "VSCode", "Postman"],
    },
];

// 4. PROJECT DATA
export const projectData = [
    {
        img: agri_flow,
        type: "Agri-Tech / Marketplace",
        year: "2026",
        title: "AgriFlow",
        category: "Apps",
        para: "A produce marketplace connecting Nigerian farmers directly with buyers, with farmer ID verification and escrow payments. Built with NestJS, Prisma, PostgreSQL and React Native (Expo).",
        buttons: [
            { text: "Live Site", link: "https://agriflow-web-rust.vercel.app/", variant: "Primary", icon: "visibility" },
            { text: "GitHub", link: "https://github.com/Mariodc-12/Agri-flow", variant: "Outline", icon: "code" },
        ],
    },
    {
        img: cdssync,
        type: "Civic Tech / Attendance",
        year: "2026",
        title: "CDSSync",
        category: "Apps",
        para: "Location-verified attendance for NYSC CDS groups, with GPS check-in, queue numbers and admin reports. Built with Next.js and Supabase.",
        buttons: [
            { text: "Live Site", link: "https://cdssync.vercel.app/", variant: "Primary", icon: "visibility" },
            { text: "GitHub", link: "https://github.com/Mariodc-12/cdssync", variant: "Outline", icon: "code" },
        ],
    },
    {
        img: lyf,
        type: "Events / Marketplace",
        year: "2026",
        title: "Lyf",
        category: "Apps",
        para: "An event marketplace with a budget wizard, vendor discovery, booking and Paystack deposits. Built with React, Express and PostgreSQL.",
        buttons: [
            { text: "Live Site", link: "https://lyf-six-beta.vercel.app/", variant: "Primary", icon: "visibility" },
            { text: "GitHub", link: "https://github.com/Mariodc-12/Lyf", variant: "Outline", icon: "code" },
        ],
    },
    {
        img: citadel,
        type: "Education / Training",
        year: "2026",
        title: "Citadel of Trained Professionals",
        category: "Apps",
        para: "Website and portal for a Lagos training and consulting firm, with course registration, payment confirmation, online exams and certificate verification. Built with PHP and MySQL.",
        buttons: [
            { text: "Live Site", link: "https://citadelprofessionals.com/", variant: "Primary", icon: "visibility" },
            { text: "GitHub", link: "https://github.com/Mariodc-12/Citadel-of-professional-", variant: "Outline", icon: "code" },
        ],
    },
    {
        img: aurelia,
        type: "Real Estate / Concept",
        year: "2026",
        title: "Aurelia Estates",
        category: "Concepts",
        para: "A concept real estate website with property filters and saved listings, using fictional sample data. Built with Next.js.",
        buttons: [
            { text: "Live Site", link: "https://aurelia-estates-gray.vercel.app/", variant: "Primary", icon: "visibility" },
            { text: "GitHub", link: "https://github.com/Mariodc-12/aurelia-estates", variant: "Outline", icon: "code" },
        ],
    },
    {
        img: cee_pic,
        type: "Engineering / Education",
        year: "2026",
        title: "CEE Gallery",
        category: "Websites",
        para: "Official digital gallery for the ESUT CEE Class of 2025. A permanent archive for the memories shared during our Final Year Brother (FYB) week.",
        buttons: [
            { text: "Live Site", link: "https://cee2025.netlify.app/", variant: "Primary", icon: "visibility" },
            { text: "GitHub", link: "https://github.com/Mariodc-12/cee2025-", variant: "Outline", icon: "code" },
        ],
    },
    {
        img: sylviaImg,
        type: "Photography / Creative",
        year: "2025",
        title: "Sylvia Studios",
        category: "Websites",
        para: "A premium photography portfolio showcasing responsive storytelling and dynamic gallery integration.",
        buttons: [
            { text: "Live Site", link: "https://sylviastudio.netlify.app", variant: "Primary", icon: "visibility" },
            { text: "GitHub", link: "https://github.com/Mariodc-12/SYLVIASTUDIOS", variant: "Outline", icon: "code" },
        ],
    },
    {
        img: kellz,
        type: "Industrial Equipment",
        year: "2025",
        title: "Kelly Industrial",
        category: "Websites",
        para: "Specialized showcase platform for industrial machinery, focusing on technical specifications and equipment supply logistics.",
        buttons: [
            { text: "Live Site", link: "https://kelly-industrial-revolution.netlify.app/", variant: "Primary", icon: "visibility" },
            { text: "GitHub", link: "https://github.com/Mariodc-12/Kelly-industrial-revolution-2023", variant: "Outline", icon: "code" },
        ],
    },
    {
        img: senoj_pic,
        type: "Branding / Printing",
        year: "2025",
        title: "Senoj Concepts",
        category: "Websites",
        para: "High-performance business site for a printing press agency, emphasizing visual branding and client portfolio management.",
        buttons: [
            { text: "Live Site", link: "https://senojconcepts.netlify.app/", variant: "Primary", icon: "visibility" },
            { text: "GitHub", link: "https://github.com/Mariodc-12/Senoj-Concepts-", variant: "Outline", icon: "code" },
        ],
    },
    {
        img: fresh,
        type: "Food Service",
        year: "2024",
        title: "FreshEat Kitchen",
        category: "Apps",
        para: "A fast-food management system featuring a dynamic menu and real-time ordering for a local kitchen business.",
        buttons: [
            { text: "Live Site", link: "https://fresh-heat-kitchen.netlify.app", variant: "Primary", icon: "visibility" },
            { text: "GitHub", link: "https://github.com/Mariodc-12/FreshEat-Kitchen", variant: "Outline", icon: "code" },
        ],
    },
];
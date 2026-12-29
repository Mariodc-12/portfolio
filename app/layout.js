import { Inter, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });

export const metadata = {
  metadataBase: new URL("https://okohvictor.netlify.app"),
  title: "Okoh Victor | Fullstack Developer",
  description: "Portfolio of Okoh Victor, a fullstack developer and computer engineering graduate in Lagos, Nigeria.",
  openGraph: {
    title: "Okoh Victor | Fullstack Developer",
    description: "Web and mobile projects by Okoh Victor, including AgriFlow, CDSSync and Lyf.",
    url: "/",
    type: "website",
  },
};

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint */}
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}" }} />
      </head>
      <body
        className={`${inter.variable} ${display.variable} font-sans antialiased`}
      >
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}

import { Inter, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"]
});

const serif = DM_Serif_Display({
  subsets: ["latin"], weight: ["400"]
});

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
        className={`${inter.variable} ${serif.variable} antialiased`}
      >
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppSideBar from "@/components/AppSideBar";
import { ThemeProvider } from "@/components/themes/ThemeProvider";
import NavBar from "@/components/NavBar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { cookies } from "next/headers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Admin Dashboard",
    template: "%s | Zayd Dashboard", 
  },
  description: "Modern Admin Dashboard built with Next.js 15 and Shadcn/UI",
};

export default async function RootLayout({ children }) {
  const cookieStore = await cookies()
  const defaultOpen = cookieStore.get("sidebar:state")?.value === "true"
  return (
    <html
      lang="en" 
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning>
<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <SidebarProvider defaultOpen={defaultOpen}>
          <AppSideBar/>

         <main className="flex-1 w-full min-h-screen ">
        <NavBar />
        <div className="px-4 pb-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
          </SidebarProvider>
          </ThemeProvider>
        </body>
    </html>
  );
}

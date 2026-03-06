import { ClerkProvider } from '@clerk/nextjs'
import "./globals.css";
import Sidebar from '@/components/Sidebar/Sidebar';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="bg-[#05070a] text-white flex overflow-hidden">
          
          {/* Sidebar fixed rahega */}
          <Sidebar />
          
          {/* Margin fix: 'ml-72' ko hata kar humne 'flex-1' rakha hai. 
            Isse Sidebar apni width khud occupy karega aur content bachi hui jagah lega.
            Padding left 'pl-20' isliye taki collapsed sidebar ke piche content na chhup jaye.
          */}
          <main className="flex-1 ml-20 transition-all duration-300 h-screen overflow-y-auto custom-scrollbar">
            <div className="max-w-[1600px] mx-auto">
               {children}
            </div>
          </main>
          
        </body>
      </html>
    </ClerkProvider>
  )
}
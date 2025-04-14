›import { Navigation } from './Navigation'
import Image from 'next/image'

interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <>
      <Navigation />
      <main className="main-wrapper">
        {children}
      </main>
      <footer className="footer04_component relative">
        <Image 
          src="/images/Hero-header-section-4.png"
          alt="Footer background"
          className="object-cover"
          width={1440}
          height={400}
          priority={false}
        />
        <div className="page-padding relative z-10">
          <div className="container-large">
            <div className="padding-vertical padding-xlarge">
              {/* Footer content will be added here */}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
* *I	IŒ Œ◊
◊Î ÎÏ
ÏÌ Ì
Ò ÒÚ
ÚÛ Ûã
ãç çé
éŸ ŸÁ
Á› 2^file:///c:/Users/Ethan/OneDrive/Documents/GitHub/website-next/src/components/layout/Layout.tsx
import type { Metadata } from 'next'
import '../index.css'
import '../App.css'
import './profile/profile.css'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

export const metadata: Metadata = {
    title: 'Dashboard',
    description: 'Dashboard Application',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>
                <div className="app-container">
                    <Sidebar />
                    <div className="main-content">
                        <Header />
                        <main className="page-content">
                            {children}
                        </main>
                    </div>
                </div>
            </body>
        </html>
    )
}

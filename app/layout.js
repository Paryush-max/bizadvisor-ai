import './globals.css'

export const metadata = {
  title: 'AI Consultant',
  description: 'Your AI-powered business consultant',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
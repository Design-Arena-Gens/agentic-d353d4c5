export const metadata = {
  title: 'Food Ordering App',
  description: 'Order delicious food online',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}

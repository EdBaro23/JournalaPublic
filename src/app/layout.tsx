import './globals.css'; // Import global styles

export const metadata = {
  title: 'My Website',
  description: 'Next.js App with App Router',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <main>{children}</main>
        <footer style={{ backgroundColor: '#333', padding: '10px', color: 'white' }}>
          &copy; 2024 MyWebsite
        </footer>
      </body>
    </html>
  );
}

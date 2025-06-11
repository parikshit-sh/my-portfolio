// pages/_app.js
import '@/styles/globals.css'
import { ThemeProvider } from 'next-themes';

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem={true}
      storageKey="theme"
    >
      <Component {...pageProps} />
    </ThemeProvider>
  );
}

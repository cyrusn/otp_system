import 'bulma/css/bulma.min.css';
import './globals.css';
import Script from 'next/script';
import ThemeSelector from './components/ThemeSelector';
import { THEME_STORAGE_KEY } from './components/theme';

export const metadata = {
  title: "LPSS | TOTP",
  description: "Learn how to use Authenticator Apps for 2FA Login",
  icons: {
    icon: `${process.env.BASE_PATH || ''}/favicon.png`,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="" style={{ minHeight: '100vh' }}>
        <Script id="theme-initializer" strategy="beforeInteractive">
          {`
            try {
              const theme = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
              if (theme === 'light' || theme === 'dark') {
                document.documentElement.dataset.theme = theme;
              }
            } catch (error) {
              console.error('Could not read the theme preference:', error);
              document.documentElement.dataset.themeStorageError = 'true';
            }
          `}
        </Script>
        <ThemeSelector />
        {children}
      </body>
    </html>
  );
}

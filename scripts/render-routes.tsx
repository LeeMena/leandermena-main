// Build-time only. Renders a route with the real page components (English) so
// generate-route-meta.mjs can hand crawlers that skip JavaScript the same
// text visitors see. Never imported by the site itself.
import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { ThemeProvider } from '@/context/ThemeProvider'
import { LanguageProvider } from '@/context/LanguageProvider'
import App from '@/App'

export function render(path: string): string {
  return renderToStaticMarkup(
    <StaticRouter location={path}>
      <ThemeProvider>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </ThemeProvider>
    </StaticRouter>,
  )
}

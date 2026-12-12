import { BrowserRouter, HashRouter, Route, Routes } from 'react-router-dom'
import { HubProvider } from './HubContext.jsx'
import { env } from './env.js'
import Layout from './Layout.jsx'
import Home from './Home.jsx'
import SectionPage from './SectionPage.jsx'
import ItemPage from './ItemPage.jsx'
import MyHub from './MyHub.jsx'
import { StartPage, FaqPage, SearchPage, GlancePage, NotFoundPage } from './Simple.jsx'

// The single-file preview uses # addresses; the published site uses normal addresses plus 404.html.
const Router = env.preview ? HashRouter : BrowserRouter

export default function App() {
  return (
    <Router basename={env.preview ? undefined : import.meta.env.BASE_URL}>
      <HubProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/start" element={<StartPage />} />
            <Route path="/s/:sectionId" element={<SectionPage />} />
            <Route path="/i/:itemId" element={<ItemPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/glance" element={<GlancePage />} />
            <Route path="/my-hub" element={<MyHub />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </HubProvider>
    </Router>
  )
}

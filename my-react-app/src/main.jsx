import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import Catalog from './pages/Catalog.jsx'
import ItemPage from './pages/ItemPage.jsx'
import NotFound from './pages/NotFound.jsx'
import { ProductsProvider } from './context/ProductsContext.jsx'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
      <ProductsProvider>
        <Routes>
          <Route element={<App />}>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/items/:id" element={<ItemPage />} />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </ProductsProvider>
    </BrowserRouter>,
)

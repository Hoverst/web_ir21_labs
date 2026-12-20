import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Provider } from 'react-redux'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import Catalog from './pages/Catalog.jsx'
import ItemPage from './pages/ItemPage.jsx'
import CartPage from './pages/CartPage.jsx'
import NotFound from './pages/NotFound.jsx'
import { ProductsProvider } from './context/ProductsProvider.jsx'
import { store } from './store/store.js'

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
      <BrowserRouter>
        <ProductsProvider>
          <Routes>
            <Route element={<App />}>
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/items/:id" element={<ItemPage />} />
              <Route path="/cart" element={<CartPage />} />

              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </ProductsProvider>
      </BrowserRouter>
    </Provider>,
)

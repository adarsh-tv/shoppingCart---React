import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './components/Navbar';
import Products from './pages/Products';
import Footer from './components/Footer';
import Cart from './pages/Cart';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import ContextProvider from './Features/ContextProvider';

const App = () => (
  <ContextProvider>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Products />} />
        <Route path='/cart' element={<Cart />} />
      </Routes>
      <Footer />
    </BrowserRouter>
    </ContextProvider>
)

export default App

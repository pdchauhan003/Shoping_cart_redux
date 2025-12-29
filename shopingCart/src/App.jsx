import React from 'react';
import Header from './Header';
import Product from './Product';
import { BrowserRouter ,Routes,Route } from 'react-router-dom'
import CartList from './CartList';
import {Toaster} from 'react-hot-toast';
function App() {
  return (
    <>
      <BrowserRouter>
         <Header/>
         <Routes>
            <Route path='/' element={<Product/>}/>
            <Route path='/cart' element={ <CartList/>}/>
         </Routes>
          <Toaster/>
      </BrowserRouter>
    </>
  )
}
export default App

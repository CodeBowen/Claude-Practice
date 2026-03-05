import { Routes, Route } from 'react-router';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { HomePage } from './Pages/home/HomePage';
import { CheckoutPage } from './Pages/checkout/CheckoutPage';
import { OrderPage } from './Pages/orders/OrderPage';
import { TrackingPage } from './Pages/TrackingPage';
import { NotFoundPage } from './Pages/NotFoundPage';
import './App.css'

window.axios = axios;

function App() {
  const [cart, setCart] = useState([]);

    const loadCart = async () => {
      const response = await axios.get('/api/cart-items?expand=product');
      setCart(response.data);
    };

  useEffect(() => {
    loadCart();
  }, []);


  return (
    <Routes>
      <Route index element={<HomePage cart={cart} loadCart= {loadCart}/>} />
      <Route path="/checkout" element={<CheckoutPage cart={cart} loadCart={loadCart} />} />
      <Route path="/orders" element={<OrderPage cart={cart} loadCart={loadCart}/>} />
      <Route path="/tracking/:orderId/:productId" element={<TrackingPage cart={cart}/>} />
      <Route path="*" element={<NotFoundPage cart={cart}/>} />
    </Routes>
  )
}

export default App

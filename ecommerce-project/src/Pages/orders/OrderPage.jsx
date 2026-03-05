import { useState, useEffect, Fragment } from 'react'
import { Header } from '../../components/Header';
import { OrdersGrid } from './OrdersGrid';
import axios from 'axios';
import './OrderPage.css';

export function OrderPage({ cart, loadCart}) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {

    const fetchingOderPageData = async () => {
      const response = await axios.get('/api/orders?expand=products');
      setOrders(response.data);
    }
    fetchingOderPageData();
  }, []);


  return (
    <>
      <link rel="icon" type="image/svg+xml" href="images/icons/orders-favicon.png" />
      <Header cart={cart} />
      <div className="orders-page">
        <div className="page-title">Your Orders</div>
        <OrdersGrid orders={orders} loadCart={loadCart}/>
      </div>
    </>
  );
}
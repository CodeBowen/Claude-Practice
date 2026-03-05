import { NavLink, useNavigate, useSearchParams } from 'react-router';
import { useState } from 'react';
import LogoWhiteImage from '../assets/images/logo-white.png'
import MoblieLogoWhiteImage from '../assets/images/mobile-logo-white.png'
import './Header.css';

export function Header({ cart }) {
  const [searchParams] = useSearchParams();
  const naviageteToHomePage = useNavigate(); 

  const searchText = searchParams.get('search');
  const [search, setSearch] = useState(searchText || '');

  let totalQuantity = 0;
  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  });

  const searchUpdate = (event) => {
    setSearch(event.target.value);
  }

  const handleSearchInput = () => {
    console.log(search);
    naviageteToHomePage(`/?search=${search}`);
  }



  return (
    <div className="header">
      <div className="left-section">
        <NavLink to="/" className="header-link">
          <img className="logo"
            src={LogoWhiteImage} />
          <img className="mobile-logo"
            src={MoblieLogoWhiteImage} />
        </NavLink>
      </div>

      <div className="middle-section">
        <input
          className="search-bar"
          type="text"
          placeholder="Search"
          onChange={searchUpdate}
        />

        <button className="search-button" onClick={handleSearchInput}>
          <img className="search-icon" src="images/icons/search-icon.png" />
        </button>
      </div>

      <div className="right-section">
        <NavLink className="orders-link header-link" to="/orders">

          <span className="orders-text">Orders</span>
        </NavLink>

        <NavLink className="cart-link header-link" to="/checkout">
          <img className="cart-icon" src="images/icons/cart-icon.png" />
          <div className="cart-quantity">{totalQuantity}</div>
          <div className="cart-text">Cart</div>
        </NavLink>
      </div>
    </div>
  );
}
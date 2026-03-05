import { Link } from 'react-router';
import LogoImage from '../../assets/images/logo.png'
import MobileLogo from '../../assets/images/mobile-logo.png'
import './CheckoutHeader.css';

export function CheckOutHeader({ cart }) {

  let totalQuantity = 0;
  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  });
  return (
    <>
      <link rel="icon" type="image/svg+xml" href="images/icons/cart-favicon.png" />

      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <Link to="/">
              <img className="logo" src={LogoImage} />
              <img className="mobile-logo" src={MobileLogo} />
            </Link>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (<Link className="return-to-home-link"
              to="/"> {totalQuantity} items</Link>)
          </div>

          <div className="checkout-header-right-section">
            <img src="images/icons/checkout-lock-icon.png" />
          </div>
        </div>
      </div>
    </>
  );
}
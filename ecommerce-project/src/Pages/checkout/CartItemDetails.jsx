import axios from "axios";
import { formatMoney } from "../../utils/money";
import './CartItemDetails.css'
import { useState } from "react";

export function CartItemDetails({ cartItem, loadCart }) {

  const [isUpdatingQuantity, setIsUpdatingQuantity] = useState(false);
  const [quantity, setQuantity] = useState(cartItem.quantity);

  // const switchQuantityTextBox = () => {
  //   if (isUpdatingQuantity) {
  //     updateCartItem();
  //     setIsUpdatingQuantity(false);
  //   }
  //   else {
  //     setIsUpdatingQuantity(true);
  //   }
  // }

  const updateQuantity = async () => {

    if (isUpdatingQuantity) {
      await axios.put(`api/cart-items/${cartItem.productId}`, { quantity: Number(quantity) });
      await loadCart();
      setIsUpdatingQuantity(false);
    }
    else {
      setIsUpdatingQuantity(true);
    }  
  }

  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
  }

  function updateQuantityInput(event) {
    setQuantity(event.target.value);
  }

  const handleQuantityKeyDown = (event) => {
    if (event.key === 'Enter') {
      updateQuantity();
      setIsUpdatingQuantity(false);
    }
    else if (event.key === 'Escape') {
      setQuantity(cartItem.quantity);
      setIsUpdatingQuantity(false);
    }
  }

  return (
    <>
      <img className="product-image"
        src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">
          {cartItem.product.name}
        </div>
        <div className="product-price">
          {formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity:
            {isUpdatingQuantity &&
              <input
                className="update-quantity-input"
                type="text"
                style={{ opacity: setIsUpdatingQuantity ? 1 : 0 }}
                value={quantity}
                onChange={updateQuantityInput}
                onKeyDown={handleQuantityKeyDown}
              />}
            <span className="quantity-label">{cartItem.quantity}</span>
          </span>
          <span className="update-quantity-link link-primary"
            onClick={updateQuantity}>
            Update
          </span>
          <span className="delete-quantity-link link-primary"
            onClick={deleteCartItem}>
            Delete
          </span>
        </div>
      </div>
    </>
  );
}
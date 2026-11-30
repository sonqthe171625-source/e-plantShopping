import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // Calculate total amount for all products in the cart
  const calculateTotalAmount = () => {
    return cart
      .reduce((total, item) => {
        const unitPrice = parseFloat(item.cost.substring(1));
        return total + unitPrice * item.quantity;
      }, 0)
      .toFixed(2);
  };

  const handleContinueShopping = (e) => {
    onContinueShopping(e);
  };

  const handleCheckoutShopping = () => {
    alert('Functionality to be added for future reference — Coming Soon!');
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  // Calculate total cost based on quantity for an individual item
  const calculateTotalCost = (item) => {
    const unitPrice = parseFloat(item.cost.substring(1));
    return (unitPrice * item.quantity).toFixed(2);
  };

  return (
    <div className="cart-container" style={{ maxWidth: '800px', margin: '30px auto', padding: '20px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
      <h2 style={{ color: 'black', textAlign: 'center', marginBottom: '20px' }}>
        Total Cart Amount: ${calculateTotalAmount()}
      </h2>

      <div>
        {cart.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#666', fontSize: '1.1rem', margin: '30px 0' }}>
            Your shopping cart is currently empty.
          </p>
        ) : (
          cart.map((item) => (
            <div className="cart-item" key={item.name} style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #eee', padding: '15px 0', gap: '20px' }}>
              <img className="cart-item-image" src={item.image} alt={item.name} style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '6px' }} />
              <div className="cart-item-details" style={{ flex: 1 }}>
                <div className="cart-item-name" style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>{item.name}</div>
                <div className="cart-item-cost" style={{ color: '#555', margin: '5px 0' }}>Unit Price: {item.cost}</div>

                <div className="cart-item-quantity" style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '10px 0' }}>
                  <button
                    className="cart-item-button cart-item-button-dec"
                    onClick={() => handleDecrement(item)}
                    style={{ padding: '5px 12px', fontSize: '1rem', cursor: 'pointer' }}
                  >
                    -
                  </button>
                  <span className="cart-item-quantity-value" style={{ fontWeight: 'bold' }}>{item.quantity}</span>
                  <button
                    className="cart-item-button cart-item-button-inc"
                    onClick={() => handleIncrement(item)}
                    style={{ padding: '5px 12px', fontSize: '1rem', cursor: 'pointer' }}
                  >
                    +
                  </button>
                </div>

                <div className="cart-item-total" style={{ fontWeight: 'bold', marginBottom: '10px' }}>
                  Total: ${calculateTotalCost(item)}
                </div>

                <button
                  className="cart-item-delete"
                  onClick={() => handleRemove(item)}
                  style={{ backgroundColor: '#e74c3c', color: 'white', border: 'none', padding: '6px 14px', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="continue_shopping_btn" style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '30px' }}>
        <button
          className="get-started-button"
          onClick={(e) => handleContinueShopping(e)}
          style={{ backgroundColor: '#4CAF50', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '5px', fontSize: '1rem', cursor: 'pointer' }}
        >
          Continue Shopping
        </button>
        <button
          className="get-started-button1"
          onClick={handleCheckoutShopping}
          style={{ backgroundColor: '#2e7d32', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '5px', fontSize: '1rem', cursor: 'pointer' }}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartItem;

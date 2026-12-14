import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import CheckoutModal from './CheckoutModal';
import './Cart.css';

function CartItemRow({ item, updateQuantity, setItemQuantity }) {
  const [draftQty, setDraftQty] = useState(String(item.quantity));

  useEffect(() => {
    setDraftQty(String(item.quantity));
  }, [item.quantity]);

  const handleQtyChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    setDraftQty(raw);
    if (raw !== '') {
      const parsed = parseInt(raw, 10);
      if (parsed >= 1) {
        setItemQuantity(item.cartKey, parsed);
      }
    }
  };

  const commitDraftQty = () => {
    const parsed = parseInt(draftQty, 10);
    if (!parsed || parsed < 1) {
      setDraftQty(String(item.quantity));
    } else {
      setItemQuantity(item.cartKey, parsed);
      setDraftQty(String(parsed));
    }
  };

  return (
    <li className="cart-item">
      {item.image ? (
        <img src={item.image} alt={item.name} className="cart-item-img" />
      ) : (
        <div className="cart-item-img-placeholder">Image</div>
      )}

      <div className="cart-item-details">
        <h4 className="cart-item-name">
          {item.name}
          {item.size && <span className="cart-item-size"> ({item.size})</span>}
        </h4>
        <p className="cart-item-price">₹{item.newPrice.toFixed(2)}</p>

        <div className="cart-quantity-controls">
          <button
            className="qty-btn"
            onClick={() => updateQuantity(item.cartKey, -1)}
            aria-label={`Decrease quantity of ${item.name}`}
          >
            <Minus size={14} />
          </button>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            className="qty-input"
            value={draftQty}
            onFocus={(e) => e.target.select()}
            onChange={handleQtyChange}
            onBlur={commitDraftQty}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                commitDraftQty();
                e.currentTarget.blur();
              }
            }}
            aria-label={`Quantity for ${item.name}`}
          />
          <button
            className="qty-btn"
            onClick={() => updateQuantity(item.cartKey, 1)}
            aria-label={`Increase quantity of ${item.name}`}
          >
            <Plus size={14} />
          </button>

          <button
            className="btn-icon remove-btn"
            onClick={() => updateQuantity(item.cartKey, -item.quantity)}
            aria-label={`Remove ${item.name} from cart`}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </li>
  );
}

function Cart({ isOpen, onClose, cartItems, updateQuantity, setItemQuantity, cartTotal }) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  
  const handleCheckout = (userDetails) => {
    const { name, phone, email } = userDetails;
    if (cartItems.length === 0 || !name.trim() || !phone.trim()) return;
    
    // Send to Google Sheets
    const scriptUrl = "https://script.google.com/macros/s/AKfycbydusWFR2VJNSPmbR-pcyhfAMHa8FCT4nffC-QC3NW1RauvtBrJLUz7EwwBZ6IB3wLFCA/exec";
    
    let details = cartItems.map(item => `${item.name}${item.size ? ` (${item.size})` : ''} (Qty: ${item.quantity})`).join(", ");
    
    try {
      fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain',
        },
        body: JSON.stringify({
          type: 'Cart Checkout',
          name: name,
          phone: phone,
          email: email,
          details: details,
          totalAmount: cartTotal
        })
      });
    } catch (e) {
      console.error("Failed to send to Google Sheets", e);
    }
    
    // Format cart text for WhatsApp
    let orderText = `Hello! I would like to place an order:\n\n*Name:* ${name}\n*Phone:* ${phone}\n${email ? `*Email:* ${email}\n\n` : '\n'}`;
    
    cartItems.forEach(item => {
      orderText += `*${item.name}${item.size ? ` (${item.size})` : ''}*\n`;
      orderText += `Quantity: ${item.quantity}\n`;
      orderText += `Price: ₹${(item.newPrice * item.quantity).toFixed(2)}\n\n`;
    });
    
    orderText += `*Total Amount:* ₹${cartTotal.toFixed(2)}`;
    
    const encodedText = encodeURIComponent(orderText);
    
    // WhatsApp number
    const waNumber = "918177906464"; 
    const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`;
    
    window.open(waUrl, "_blank");
    setIsCheckingOut(false);
    onClose();
  };

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <div className={`cart-panel ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="btn-icon" onClick={onClose}>
            <X size={24} />
          </button>
        </div>
        
        <div className="cart-content">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty.</p>
            </div>
          ) : (
            <ul className="cart-items">
              {cartItems.map(item => (
                <CartItemRow
                  key={item.cartKey}
                  item={item}
                  updateQuantity={updateQuantity}
                  setItemQuantity={setItemQuantity}
                />
              ))}
            </ul>
          )}
        </div>
        
        {cartItems.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Total</span>
              <span className="total-amount">₹{cartTotal.toFixed(2)}</span>
            </div>
            <button className="btn btn-primary checkout-btn" onClick={() => setIsCheckingOut(true)}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>

      <CheckoutModal 
        isOpen={isCheckingOut} 
        onClose={() => setIsCheckingOut(false)} 
        cartTotal={cartTotal}
        onConfirm={handleCheckout}
      />
    </>
  );
}

export default Cart;

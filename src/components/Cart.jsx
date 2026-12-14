import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import CheckoutModal from './CheckoutModal';
import { calculateGstBreakdown, createQuotationNumber, downloadQuotationPdf } from '../utils/invoice';
import { saveOrderEnquiry } from '../lib/supabase';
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
  const { subtotal, gstAmount, grandTotal } = calculateGstBreakdown(cartTotal);

  const handleDownloadQuotation = (customer) => {
    if (cartItems.length === 0) return;
    downloadQuotationPdf({
      cartItems,
      subtotal,
      gstAmount,
      grandTotal,
      customer,
    });
  };

  const handleCheckout = (userDetails) => {
    const { name, phone, email } = userDetails;
    if (cartItems.length === 0 || !name.trim() || !phone.trim() || !email.trim()) return;

    const cleanCustomer = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
    };

    const quotationNo = createQuotationNumber();
    const dateStr = new Date().toLocaleDateString('en-IN');

    const details = cartItems
      .map(item => `${item.name}${item.size ? ` (${item.size})` : ''} (Qty: ${item.quantity})`)
      .join(', ');

    saveOrderEnquiry({
      type: 'Cart Checkout',
      name: cleanCustomer.name,
      phone: cleanCustomer.phone,
      email: cleanCustomer.email,
      details: `[${quotationNo}] ${details}`,
      subtotal,
      gstAmount,
      totalAmount: grandTotal,
    });

    // Automatically download the unpaid Price Quotation PDF so the customer can attach it if needed
    downloadQuotationPdf({
      cartItems,
      subtotal,
      gstAmount,
      grandTotal,
      customer: cleanCustomer,
      quotationNo,
    });

    // Format itemized Price Quotation for WhatsApp
    let orderText = `*Aarya Polymer — Order Enquiry & Price Quotation*\n`;
    orderText += `*Quotation No:* ${quotationNo}\n`;
    orderText += `*Date:* ${dateStr}\n\n`;
    orderText += `*Customer:* ${cleanCustomer.name}\n`;
    orderText += `*Phone:* ${cleanCustomer.phone}\n`;
    orderText += `*Email:* ${cleanCustomer.email}\n\n`;
    orderText += `*Items:*\n`;

    cartItems.forEach((item, idx) => {
      const lineTotal = item.newPrice * item.quantity;
      orderText += `${idx + 1}. *${item.name}${item.size ? ` (${item.size})` : ''}*\n`;
      orderText += `   Qty: ${item.quantity} × ₹${item.newPrice.toFixed(2)} = ₹${lineTotal.toFixed(2)}\n`;
    });

    orderText += `\n*Subtotal:* ₹${subtotal.toFixed(2)}\n`;
    orderText += `*Estimated GST (18%):* ₹${gstAmount.toFixed(2)}\n`;
    orderText += `*Estimated Total (incl. GST):* ₹${grandTotal.toFixed(2)}\n\n`;
    orderText += `_Note: Unpaid Price Quotation / Estimate only (not a Tax Invoice or proof of payment). Official GST Tax Invoice will be issued after payment confirmation._`;

    const encodedText = encodeURIComponent(orderText);

    // WhatsApp number
    const waNumber = "918177906464";
    const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`;

    window.open(waUrl, "_blank");
  };

  const handleCloseCheckout = () => {
    setIsCheckingOut(false);
  };

  const handleFinishOrder = () => {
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
            <div className="cart-summary-rows">
              <div className="cart-summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="cart-summary-row">
                <span>GST (18%)</span>
                <span>₹{gstAmount.toFixed(2)}</span>
              </div>
              <div className="cart-total">
                <span>Total (incl. GST)</span>
                <span className="total-amount">₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>
            <button className="btn btn-primary checkout-btn" onClick={() => setIsCheckingOut(true)}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>

      <CheckoutModal 
        isOpen={isCheckingOut} 
        onClose={handleCloseCheckout}
        onDone={handleFinishOrder}
        subtotal={subtotal}
        gstAmount={gstAmount}
        grandTotal={grandTotal}
        onDownloadQuotation={handleDownloadQuotation}
        onConfirm={handleCheckout}
      />
    </>
  );
}

export default Cart;

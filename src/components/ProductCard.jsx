import React, { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import './ProductCard.css';

function ProductCard({ product, onAddToCart }) {
  const variants = product.variants;
  const defaultSize = variants
    ? (variants.find(v => v.size === '500 ml') || variants[0]).size
    : null;
  const [selectedSize, setSelectedSize] = useState(defaultSize);
  const [isCardPulsing, setIsCardPulsing] = useState(false);
  const [isJustAdded, setIsJustAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isTouchOpen, setIsTouchOpen] = useState(false);

  const isDetailsOpen = isTouchOpen || (isHovered && !isDismissed);

  const activeVariant = variants
    ? variants.find(v => v.size === selectedSize) || variants[0]
    : null;
  const currentPrice = activeVariant ? activeVariant.price : product.newPrice;

  const triggerCardPulse = () => {
    setIsCardPulsing(false);
    requestAnimationFrame(() => setIsCardPulsing(true));
    setTimeout(() => setIsCardPulsing(false), 380);
  };

  const handleToggleDetails = (e) => {
    e.stopPropagation();
    if (isDetailsOpen) {
      setIsDismissed(true);
      setIsTouchOpen(false);
    } else {
      setIsDismissed(false);
      setIsTouchOpen(true);
    }
    triggerCardPulse();
  };

  const handleAdd = (e) => {
    e.stopPropagation();
    triggerCardPulse();
    setIsJustAdded(true);
    setTimeout(() => setIsJustAdded(false), 650);
    onAddToCart({
      ...product,
      size: activeVariant ? activeVariant.size : undefined,
      newPrice: currentPrice,
    });
  };

  return (
    <div
      className={`product-card ${isCardPulsing ? 'card-clicked' : ''} ${isDetailsOpen ? 'details-open' : ''}`}
      onClick={triggerCardPulse}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') {
          setIsHovered(true);
        }
      }}
      onPointerLeave={() => {
        setIsHovered(false);
        setIsDismissed(false);
        setIsTouchOpen(false);
      }}
    >
      <div
        className="product-image-container"
        onClick={handleToggleDetails}
      >
        {product.image ? (
          <img src={product.image} alt={product.name} className="product-image" />
        ) : (
          <div className="product-image-placeholder">
            <span>Image Coming Soon</span>
          </div>
        )}

        {product.details && (
          <div className="product-detail-backdrop" aria-hidden={!isDetailsOpen}>
            <div className="product-detail-glass">
              <div className="detail-glass-title">{product.name}</div>
              <p className="detail-glass-summary">{product.details.summary}</p>
              <ul className="detail-glass-points">
                {product.details.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>

        {variants && (
          <div className="product-variants" role="group" aria-label={`Select size for ${product.name}`}>
            {variants.map(variant => (
              <button
                key={variant.size}
                type="button"
                className={`variant-btn ${selectedSize === variant.size ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedSize(variant.size);
                  triggerCardPulse();
                }}
              >
                {variant.size}
              </button>
            ))}
          </div>
        )}
        
        <div className="product-footer">
          <div className="product-price-wrapper">
            {product.oldPrice && (
              <span className="product-old-price">₹{product.oldPrice.toFixed(2)}</span>
            )}
            <span className="product-price">₹{currentPrice.toFixed(2)}</span>
          </div>
          
          <button 
            className={`btn btn-outline btn-add ${isJustAdded ? 'added' : ''}`}
            onClick={handleAdd}
            aria-label={`Add ${product.name}${activeVariant ? ` (${activeVariant.size})` : ''} to cart`}
          >
            {isJustAdded ? <Check size={18} /> : <Plus size={18} />}
            <span>{isJustAdded ? 'Added' : 'Add'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;

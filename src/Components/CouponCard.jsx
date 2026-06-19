import { useState } from 'react';
import './CouponCard.css';
import { Link } from 'react-router-dom';

function CouponCard({ coupon }) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(coupon.couponCode);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const offerPrice =
    coupon.originalPrice -
    (coupon.originalPrice * coupon.discountPercentage) / 100;

  return (
    <div className="coupon-card">

    
      {/* Image */}
      <div className="card-image">
        <img
          src={coupon.image}
          alt={coupon.storeName}
          className="product-image"
        />
      </div>

      {/* Header */}
      <div className="card-header">
        

        <div className="title-wrapper">
          <h3 className="store-name">
            {coupon.storeName}
          </h3>

          <span
            className="discount-star-inline"
            style={{ backgroundColor: coupon.badgeColor }}
          >
            <span className="discount-star-content">
              {coupon.discountPercentage > 0
                ? `${coupon.discountPercentage}% OFF`
                : 'Offer'}
            </span>
          </span>
        </div>
      </div>

      {/* Offer */}
      <div className="offer-section">
        <h4 className="offer-title">
          {coupon.offerTitle}
        </h4>
      </div>

     
      {/* Buttons */}
      <div className="button-group">

        

        <Link
          to={`/coupon/${coupon.id}`}
          style={{ textDecoration: 'none' }}
        >
          <button className="deal-btn">
            View Details
          </button>
        </Link>

      </div>

    </div>
  );
}

export default CouponCard;
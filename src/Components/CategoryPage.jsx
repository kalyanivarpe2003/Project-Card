import { useParams, useNavigate } from 'react-router-dom';
import CouponCard from './CouponCard';
import {
  medicalCoupons,
  financeCoupons,
  electronicsCoupons,
  onlineTeachingCoupons
} from '../Data/CouponData';
import './CategoryPage.css';

function CategoryPage() {
  const { category } = useParams();
  const navigate = useNavigate();

  // Map category slug to data
  const categoryMap = {
    'medical': { name: 'Medical', coupons: medicalCoupons },
    'finance': { name: 'Finance', coupons: financeCoupons },
    'electronics': { name: 'Electronics', coupons: electronicsCoupons },
    'online-teaching': { name: 'Online Teaching', coupons: onlineTeachingCoupons }
  };

  const categoryData = categoryMap[category];

  if (!categoryData) {
    return (
      <div className="error-container">
        <h2>Category not found</h2>
        <button onClick={() => navigate('/')} className="back-btn">
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="category-page">
      {/* Category Header */}
      <div className="category-header">
        
        <h1 className="category-title">{categoryData.name} Coupons</h1>
        <p className="coupon-count">{categoryData.coupons.length} Deals Available</p>
      </div>

      {/* Filter Info */}
      <div className="filter-info">
        <span className="filter-tag">All Offers</span>
      </div>

      {/* Coupons Grid */}
      <div className="coupons-grid">
        {categoryData.coupons.map((coupon) => (
          <CouponCard key={coupon.id} coupon={coupon} />
        ))}
      </div>

      {/* No Results (backup) */}
      {categoryData.coupons.length === 0 && (
        <div className="no-results">
          <p>No coupons available for this category at the moment.</p>
        </div>
      )}
    </div>
  );
}

export default CategoryPage;

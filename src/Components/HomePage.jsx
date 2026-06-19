import { useNavigate } from 'react-router-dom';
import './HomePage.css';

function HomePage() {
  const navigate = useNavigate();

  const categories = [
    {
      id: 1,
      name: 'Medical',
      slug: 'medical',
      icon: '💊',
      description: 'Health & Pharmacy Deals',
      color: '#f8f3f2'
    },
    {
      id: 2,
      name: 'Finance',
      slug: 'finance',
      icon: '💰',
      description: 'Investment & Banking Offers',
      color: '#f4f7f9'
    },
    {
      id: 3,
      name: 'Electronics',
      slug: 'electronics',
      icon: '📱',
      description: 'Tech & Gadget Discounts',
      color: '#fdfefd'
    },
    {
      id: 4,
      name: 'Online Teaching',
      slug: 'online-teaching',
      icon: '🎓',
      description: 'Learning & Course Coupons',
      color: '#fbfaf8'
    }
  ];

  const handleCategoryClick = (slug) => {
    navigate(`/category/${slug}`);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <h1 className="hero-title">Discover Amazing Deals</h1>
        <p className="hero-subtitle">Find the best coupons and offers across multiple categories</p>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <h2 className="section-title">Shop by Category</h2>
        
        <div className="categories-grid">
          {categories.map((category) => (
            <div
              key={category.id}
              className="category-card"
              onClick={() => handleCategoryClick(category.slug)}
              style={{ borderLeftColor: category.color }}
            >
              <div className="card-icon" style={{ backgroundColor: category.color }}>
                {category.icon}
              </div>
              <h3 className="card-title">{category.name}</h3>
              <p className="card-description">{category.description}</p>
              <span className="card-cta">Explore Deals →</span>
            </div>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="info-section">
        <div className="info-grid">
          <div className="info-item">
            <div className="info-icon">⚡</div>
            <h3>Fast & Easy</h3>
            <p>Quick access to the best deals in seconds</p>
          </div>
          <div className="info-item">
            <div className="info-icon">💯</div>
            <h3>100% Verified</h3>
            <p>All coupons are verified and working</p>
          </div>
          <div className="info-item">
            <div className="info-icon">💳</div>
            <h3>Easy to Use</h3>
            <p>Just copy the code and apply at checkout</p>
          </div>
          <div className="info-item">
            <div className="info-icon">🎉</div>
            <h3>Daily Updates</h3>
            <p>New offers added every day</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;

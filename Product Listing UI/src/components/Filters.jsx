import './Filters.css';

const Filters = ({ activeCategory, onCategoryChange, priceRange, onPriceChange }) => {
  const categories = ['All', 'Electronics', 'Gaming', 'Accessories'];

  return (
    <div className="filters-container glass">
      <div className="filter-group">
        <h3>Categories</h3>
        <div className="category-list">
          {categories.map(cat => (
            <button 
              key={cat} 
              className={`category-item ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => onCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h3>Price Range</h3>
        <div className="price-slider">
          <div className="price-inputs">
            <span>₹0</span>
            <span>₹{priceRange[1].toLocaleString('en-IN')}</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="150000" 
            step="1000"
            value={priceRange[1]}
            onChange={(e) => onPriceChange([0, parseInt(e.target.value)])}
          />
        </div>
      </div>

      <div className="filter-group">
        <h3>Sort By</h3>
        <select className="sort-select">
          <option>Relevance</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Newest First</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;

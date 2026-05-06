import "./ProductGrid.css";

export function ProductGrid({ data }) {
  return (
    <div className="product-grid">
      {data.map((e, index) => (
        <div className="product-card" key={`product-${index}`}>
          <div className="product-badge-row">
            <span className="product-brand">{e.brand}</span>
            {e.discountPercentage ? (
              <span className="product-discount">
                {Math.round(e.discountPercentage)}% OFF
              </span>
            ) : null}
          </div>
          <img className="product-image" src={e.images[0]} alt={e.title} />
          <h4 className="product-title">{e.title}</h4>
          <h3 className="product-price">₹{e.price}</h3>
          <div className="product-handler">
            <button className="add-cart-button">Add to cart</button>
            <button className="buy-now">Buy now</button>
          </div>
        </div>
      ))}
    </div>
  );
}

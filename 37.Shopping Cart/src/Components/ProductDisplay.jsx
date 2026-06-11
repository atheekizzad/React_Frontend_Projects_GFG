import React from "react";
import "../Css/ProductDisplay.css";

function ProductDisplay(props) {
  return props.typing ? (
    <div className="product-grid">
      {props.filterShow.length === 0 ? (
        <h2 className="no-match">No matches Found</h2>
      ) : (
        props.filterShow.map((item) => {
          return (
            <div className="product-card" key={item.id}>
              <div className="image-container">
                <img src={item.image} alt={item.name} />
              </div>
              <h3 className="product-name">{item.name}</h3>
              <p className="product-price">Price : ${item.price}</p>
              <button
                className="add-to-cart-btn"
                onClick={() => props.handleCart(item)}
              >
                Add to Cart
              </button>
            </div>
          );
        })
      )}
    </div>
  ) : (
    <div className="product-grid">
      {props.items.map((item) => {
        return (
          <div className="product-card" key={item.id}>
            <div className="image-container">
              <img src={item.image} alt={item.name} />
            </div>
            <h3 className="product-name"> {item.name}</h3>
            <p className="product-price">Price : ${item.price}</p>
            <button
              className="add-to-cart-btn"
              onClick={() => props.handleCart(item)}
            >
              Add to Cart
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default ProductDisplay;

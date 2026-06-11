import React from "react";
import "../Css/Cart.css";
function Cart(props) {
  return (
    <div className="cart-container">
      <h2 className="cart-title"> 🛒 Cart 🛍️</h2>
      {props.carts.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        <>
          {props.carts.map((cart) => {
            return (
              <div className="cart-item" key={cart.id}>
                <img className="cart-image" src={cart.image} alt={cart.name} />
                <div className="cart-details">
                  <h2 className="cart-name">{cart.name}</h2>
                  <p className="cart-price">price ${cart.price}</p>
                  <div className="cart-actions">
                    <button
                      className="remove-btn"
                      onClick={() => props.handleRemove(cart)}
                    >
                      Remove Product
                    </button>
                    <button onClick={() => props.handleIncrease(cart)}>
                      +
                    </button>
                    <p className="cart-quantity">{cart.quantity}</p>
                    <button onClick={() => props.handleDecrease(cart)}>
                      -
                    </button>
                  </div>
                </div>
                <div></div>
              </div>
            );
          })}
          <div className="cart-footer">
            <h3 className="total-amount">
              Total Amount : ${props.totalAmount()}
              <button
                className="checkout-button"
                onClick={() => alert(" Successfully Developed the Web Page")}
              >
                Place Order
              </button>
            </h3>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;

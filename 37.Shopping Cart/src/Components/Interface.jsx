import React, { useState } from "react";
import ProductDisplay from "./ProductDisplay";
import Search from "./Search";
import Cart from "./Cart";
import ProductsData from "../data/ProductData.js";
import "../Css/Interface.css";
function Interface() {
  const [products, setProducts] = useState(ProductsData);
  const [cardItems, setCardItems] = useState([]);
  const [searched, setSearched] = useState("");
  const [typing, setTyping] = useState(false);

  const handleAddtoCart = (item) => {
    setCardItems((prev) => {
      const checkTheExistance = prev.find((x) => x.id === item.id);
      if (checkTheExistance) {
        return prev.map((x) =>
          x.id === item.id ? { ...x, quantity: x.quantity + 1 } : x
        );
      } else {
        return [...prev, { ...item, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (item) => {
    setCardItems(cardItems.filter((X) => X.id !== item.id));
  };

  const handleIncrease = (item) => {
    const nowCart = [...cardItems];
    const updatedCart = nowCart.map((eachone) =>
      eachone.id === item.id
        ? { ...eachone, quantity: eachone.quantity + 1 }
        : eachone
    );
    setCardItems(updatedCart);
  };

  const handleDecrease = (item) => {
    const nowCart = [...cardItems];
    const updatedCart = nowCart.map((eachone) =>
      eachone.id === item.id
        ? { ...eachone, quantity: Math.max(eachone.quantity - 1, 1) }
        : eachone
    );
    setCardItems(updatedCart);
  };
  const totalAmount = () => {
    const amount = cardItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
    return amount;
  };

  const handleSearchChange = (e) => {
    setSearched(e.target.value);

    if (e.target.value.trim() === "") {
      setTyping(false);
    } else {
      setTyping(true);
      filterAsPerSearch();
    }
  };

  const filterAsPerSearch = () => {
    const productsAsperSearch = products.filter((product) =>
      product.name.toLowerCase().includes(searched.toLowerCase())
    );
    return productsAsperSearch;
  };

  return (
    <div>
      <h3 className="title">🛍️ Mock E-Commerce Website with React</h3>
      <Search handleSearchChange={handleSearchChange} searched={searched} />
      <ProductDisplay
        items={products}
        handleCart={handleAddtoCart}
        filterShow={filterAsPerSearch()}
        typing={typing}
      />
      <Cart
        carts={cardItems}
        handleRemove={removeFromCart}
        handleIncrease={handleIncrease}
        handleDecrease={handleDecrease}
        totalAmount={totalAmount}
      />
    </div>
  );
}

export default Interface;

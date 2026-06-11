import React, { useEffect, useState } from "react";
import "./crypto.css";
function Crypto() {
  const [search, setSearch] = useState("");
  const [Crypto, setCrypto] = useState([]);
  const API_key = "Xo6wGm4u+RB7Hva2p7J+lDsrsErxovtSUQ0T6ZfYynE=";
  const API = "https://openapiv1.coinstats.app/coins?limit=100&currency=INR";

  const Cryptofetch = async () => {
    try {
      const res = await fetch(API, {
        method: "GET",
        headers: {
          accept: "application/json",
          "X-API-KEY": API_key,
        },
      });
      const data = await res.json();
      setCrypto(data.result);
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    Cryptofetch();
  }, []);

  return (
    <div>
      <h1>Crypto Currencies</h1>
      <label htmlFor="search">Search</label>
      <input
        id="search"
        type="text"
        placeholder="Search...."
        onChange={(e) => setSearch(e.target.value)}
      />
      <table>
        <thead>
          <tr>
            <td>Name</td>
            <td>Symbol</td>
            <td>Rank</td>
            <td>Price</td>
            <td>Market Cap</td>
            <td>Available Supply</td>
            <td>Volume(24hrs)</td>
          </tr>
        </thead>
        <tbody>
          {Crypto.filter((crypt) =>
            crypt.name.toLowerCase().includes(search.toLowerCase())
          ).map((crypt, index) => {
            return (
              <tr key={index}>
                <td>{crypt.name}</td>
                <td>{crypt.symbol}</td>
                <td>{crypt.rank}</td>
                <td>{crypt.price.toFixed(2)}</td>
                <td>{crypt.marketCap}</td>
                <td>{crypt.availableSupply}</td>
                <td>{crypt.volume.toFixed(0)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Crypto;

import React, { useEffect, useState } from "react";
import "./crypto.css";
function CryptoMod() {
  const [search, setSearch] = useState("");
  const [Crypto, setCrypto] = useState([]);
  const [sorting, setSorting] = useState({ key: null, direction: "asc" });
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

  const handleSort = (key) => {
    setSorting((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };

  const sortedcrypto = [...Crypto].sort((a, b) => {
    if (!sorting.key) return 0;
    const aVal = a[sorting.key];
    const bVal = b[sorting.key];

    if (aVal > bVal) return sorting.direction === "asc" ? 1 : -1;
    if (aVal < bVal) return sorting.direction === "asc" ? -1 : 1;
    if (aVal === bVal) return 0;
  });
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
            <td onClick={() => handleSort("name")}>
              Name{" "}
              {sorting.key === "name"
                ? sorting.direction === "asc"
                  ? "↑"
                  : "↓"
                : ""}
            </td>
            <td onClick={() => handleSort("symbol")}>
              Symbol
              {sorting.key === "symbol"
                ? sorting.direction === "asc"
                  ? "↑"
                  : "↓"
                : ""}
            </td>
            <td onClick={() => handleSort("rank")}>
              Rank{" "}
              {sorting.key === "rank"
                ? sorting.direction === "asc"
                  ? "↑"
                  : "↓"
                : ""}
            </td>
            <td onClick={() => handleSort("price")}>
              Price
              {sorting.key === "price"
                ? sorting.direction === "asc"
                  ? "↑"
                  : "↓"
                : ""}
            </td>
            <td onClick={() => handleSort("marketCap")}>
              Market Cap{" "}
              {sorting.key === "marketCap"
                ? sorting.direction === "asc"
                  ? "↑"
                  : "↓"
                : ""}
            </td>
            <td onClick={() => handleSort("availableSupply")}>
              Available Supply{" "}
              {sorting.key === "availableSupply"
                ? sorting.direction === "asc"
                  ? "↑"
                  : "↓"
                : ""}
            </td>
            <td onClick={() => handleSort("volume")}>
              Volume(24hrs)
              {sorting.key === "volume"
                ? sorting.direction === "asc"
                  ? "↑"
                  : "↓"
                : ""}
            </td>
          </tr>
        </thead>
        <tbody>
          {sortedcrypto
            .filter((crypt) =>
              crypt.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((crypt, index) => {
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

export default CryptoMod;

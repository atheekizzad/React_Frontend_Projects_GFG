import React, { useState } from "react";

function Sort() {
  const [sortConfig, setSort] = useState({ key: null, direction: "asc" });
  const [data, setData] = useState([
    { id: 1, name: "rinas", runs: 567 },
    { id: 2, name: "Asik", runs: 467 },
    { id: 3, name: "Amjath", runs: 267 },
  ]);

  const sorted = [...data].sort((a, b) => {
    if (!sortConfig.key) return 0;
    else {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];

      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
      if (aVal === bVal) return 0;
    }
  });

  const handleSort = (key) => {
    setSort((prev) => ({
      key,
      direction: prev.key === key && prev.direction === "asc" ? "desc" : "asc",
    }));
  };
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th onClick={() => handleSort("id")}>ID</th>
            <th onClick={() => handleSort("name")}>Name</th>
            <th onClick={() => handleSort("runs")}>Runs</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((dat, index) => {
            return (
              <tr key={index}>
                <td>{dat.id}</td>
                <td>{dat.name}</td>
                <td>{dat.runs}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Sort;

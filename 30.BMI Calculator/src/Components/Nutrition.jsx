import React, { useEffect, useState } from "react";
import "./Nutrition.css";
function Nutrition() {
  const defaultItemDisplayed = [
    {
      id: 1,
      name: "Apple",
      calories: 52,
      protein: 0.26,
      carbs: 14,
      fat: 1,
      quantity: 1,
    },
    {
      id: 2,
      name: "Banana",
      calories: 80,
      protein: 1.09,
      carbs: 23,
      fat: 5,
      quantity: 1,
    },
    {
      id: 3,
      name: "Grapes",
      calories: 40,
      protein: 0.2,
      carbs: 20,
      fat: 2,
      quantity: 1,
    },
    {
      id: 4,
      name: "orange",
      calories: 35,
      protein: 0.15,
      carbs: 25,
      fat: 4,
      quantity: 1,
    },
  ];

  const details = ["name", "calories", "protein", "carbs", "fat"];
  const [nutritionItem, setNutritionItem] = useState(defaultItemDisplayed);
  const [newItem, setNewItem] = useState({
    name: "",
    calories: "",
    protein: "",
    carbs: "",
    fat: "",
    quantity: 1,
  });
  const [editingID, setEditingID] = useState(null);
  const [editing, setEditing] = useState(false);
  const [calorieLevelWarning, setCalorieLevelWarning] = useState(null);
  const [inputWarning, setinputWarning] = useState(null);
  const [totalCalorie, setTotalCalorie] = useState();
  const handleAddItem = () => {
    if (
      newItem.name &&
      newItem.calories >= 0 &&
      newItem.fat >= 0 &&
      newItem.protein >= 0 &&
      newItem.carbs >= 0
    ) {
      setNutritionItem([...nutritionItem, { ...newItem, id: Date.now() }]);
      setNewItem({
        name: "",
        calories: "",
        protein: "",
        carbs: "",
        fat: "",
        quantity: 1,
      });
      setinputWarning(null);
    } else {
      setinputWarning("Please Enter Valid Input");
    }
  };

  const handleEditItem = (index) => {
    setEditing(true);
    const item = nutritionItem[index];
    setNewItem({
      name: item.name,
      calories: item.calories,
      protein: item.protein,
      carbs: item.carbs,
      fat: item.fat,
      quantity: item.quantity,
    });
    setEditingID(item.id);
  };

  const handleUpdateItem = () => {
    if (
      newItem.name &&
      newItem.calories >= 0 &&
      newItem.fat >= 0 &&
      newItem.protein >= 0 &&
      newItem.carbs >= 0
    ) {
      const updatedItems = [...nutritionItem];
      const index = updatedItems.findIndex((item) => item.id === editingID);
      updatedItems[index] = { ...newItem, id: editingID };
      setNutritionItem(updatedItems);
      setNewItem({
        name: "",
        calories: "",
        protein: "",
        carbs: "",
        fat: "",
        quantity: 1,
      });
      setEditingID(null);
      setEditing(false);
      setinputWarning(null);
    } else {
      setinputWarning("Please Enter Valid Input");
    }
  };

  const handleDelete = (id) => {
    const updatedItems = nutritionItem.filter((item) => item.id !== id);
    setNutritionItem(updatedItems);
  };

  const totalCalories = () => {
    const sumOfCalorie = nutritionItem.reduce(
      (total, item) =>
        total + parseFloat(item.calories) * parseInt(item.quantity),
      0
    );
    setTotalCalorie(sumOfCalorie);
    if (sumOfCalorie > 1000) {
      setCalorieLevelWarning(
        "Total calories exceed recommended limit (1000 calories)!"
      );
    } else {
      setCalorieLevelWarning(null);
    }
  };

  useEffect(() => {
    totalCalories();
  }, [nutritionItem]);
  const totalProtein = () => {
    const sumOfProtein = nutritionItem.reduce(
      (total, item) =>
        total + parseFloat(item.protein) * parseInt(item.quantity),
      0
    );
    return sumOfProtein;
  };
  const totalCarbs = () => {
    const sumOfCarbs = nutritionItem.reduce(
      (total, item) => total + parseFloat(item.carbs) * parseInt(item.quantity),
      0
    );
    return sumOfCarbs;
  };
  const totalFat = () => {
    const sumOfFat = nutritionItem.reduce(
      (total, item) => total + parseFloat(item.fat) * parseInt(item.quantity),
      0
    );
    return sumOfFat;
  };

  const updateItemQuantity = (id, change) => {
    const updatedItems = nutritionItem.map((item) =>
      item.id === id
        ? { ...item, quantity: Math.max(item.quantity + change, 1) }
        : item
    );
    setNutritionItem(updatedItems);
  };

  const handleTotalReset = () => {
    setNutritionItem([]);
    setNewItem({
      name: "",
      calories: "",
      protein: "",
      carbs: "",
      fat: "",
      quantity: 1,
    });
  };
  return (
    <div className="NutritionMeter">
      <h2>Nutrition Meter</h2>
      <div className="input-group">
        {details.map((detail, index) => {
          return (
            <input
              key={index}
              type={detail === "name" ? "text" : "number"}
              placeholder={`Please Enter ${detail}`}
              value={newItem[detail]}
              onChange={(e) =>
                setNewItem({ ...newItem, [detail]: e.target.value })
              }
            />
          );
        })}
      </div>
      {editing ? (
        <button className="button-primary" onClick={handleUpdateItem}>
          Update Item
        </button>
      ) : (
        <button className="button-primary" onClick={handleAddItem}>
          Add item
        </button>
      )}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Calories</th>
            <th>Protein</th>
            <th>Carbs</th>
            <th>Fat</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {nutritionItem.map((nutrition, index) => {
            return (
              <tr key={index} className="nutrition-item">
                <td className="name">{nutrition.name}</td>
                <td>{nutrition.calories}</td>
                <td>{nutrition.protein}</td>
                <td>{nutrition.carbs}</td>
                <td>{nutrition.fat}</td>
                <td>
                  <div className="quantity-controls">
                    <button
                      className="quantity-button"
                      onClick={() => updateItemQuantity(nutrition.id, -1)}
                    >
                      -
                    </button>
                    <li>{nutrition.quantity}</li>
                    <button
                      className="quantity-button"
                      onClick={() => updateItemQuantity(nutrition.id, +1)}
                    >
                      +
                    </button>
                  </div>
                </td>
                <td>
                  {" "}
                  <div className="action-buttons">
                    <button
                      className="action-button edit"
                      onClick={() => handleEditItem(index)}
                      disabled={editing}
                    >
                      Edit
                    </button>
                    <button
                      className="action-button delete"
                      onClick={() => handleDelete(nutrition.id)}
                      disabled={editing}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="totals">
        <p>Total Calories : {totalCalorie}</p>
        <p>Total Protein : {totalProtein()}</p>
        <p>Total Carbs : {totalCarbs()}</p>
        <p>Total Fat : {totalFat()}</p>
      </div>
      <div>
        {calorieLevelWarning && (
          <div className="warning">{calorieLevelWarning}</div>
        )}
        {inputWarning && <div className="warning">{inputWarning}</div>}
      </div>
      <div>
        <button className="reset-button" onClick={handleTotalReset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default Nutrition;

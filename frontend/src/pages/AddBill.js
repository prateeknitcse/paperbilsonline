import { useState } from "react";
import API from "../api/api";

function AddBill() {
  const [shopName, setShopName] = useState("");
  const [billNumber, setBillNumber] = useState("");
  const [mobile, setMobile] = useState("");
  const [items, setItems] = useState([
    { name: "", qty: 1, price: 0 },
  ]);
const generateBillNumber = (shopName) => {
  const code = shopName
    .split(" ")
    .map(word => word[0])
    .join("")
    .toUpperCase();

  const date = new Date()
    .toISOString()
    .slice(0, 10)
    .replace(/-/g, "");

  const random = Math.floor(1000 + Math.random() * 9000);

  return `${code}-${date}-${random}`;
};

  // ➕ Add new item row
  const addItem = () => {
    setItems([...items, { name: "", qty: 1, price: 0 }]);
  };

  // ✏️ Update item
  const updateItem = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  // 💰 Calculate total
  const totalAmount = items.reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  );

  // 📤 Submit bill
  const submitBill = async () => {
    try {
      await API.post("/bills/add", {
        shopName,
        billNumber: generateBillNumber(shopName),
        mobile,
        items,
        totalAmount,
      });

      alert("Bill added successfully");

      // reset
      setShopName("");
      setBillNumber("");
      setMobile("");
      setItems([{ name: "", qty: 1, price: 0 }]);
    } catch (err) {
      alert("Failed to add bill");
    }
  };

  return (
    <div className="add-bill">
      <h2>Add Bill (Shop)</h2>

      <input
        placeholder="Shop Name"
        value={shopName}
        onChange={(e) => setShopName(e.target.value)}
      />
      <input
        placeholder="Customer Mobile"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
      />

      <h3>Items</h3>

      {items.map((item, index) => (
        <div key={index} className="item-row">
          <input
            placeholder="Item name"
            value={item.name}
            onChange={(e) =>
              updateItem(index, "name", e.target.value)
            }
          />

          <input
            type="number"
            placeholder="Qty"
            value={item.qty}
            onChange={(e) =>
              updateItem(index, "qty", Number(e.target.value))
            }
          />

          <input
            type="number"
            placeholder="Price"
            value={item.price}
            onChange={(e) =>
              updateItem(index, "price", Number(e.target.value))
            }
          />
        </div>
      ))}

      <button onClick={addItem}>+ Add Item</button>

      <h3>Total: ₹{totalAmount}</h3>

      <button onClick={submitBill}>Save Bill</button>
    </div>
  );
}

export default AddBill;

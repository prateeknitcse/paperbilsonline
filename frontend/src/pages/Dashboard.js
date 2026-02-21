import { useEffect, useState } from "react";
import API from "../api/api";

function Dashboard() {
  const [bills, setBills] = useState([]);
  const [search, setSearch] = useState("");
  const [minAmount, setMinAmount] = useState("");

  useEffect(() => {
    const fetchBills = async () => {
      try {
        const res = await API.get("/bills/my-bills");
        setBills(res.data);
      } catch (err) {
        console.error("Failed to fetch bills");
      }
    };

    fetchBills();
  }, []);

  const downloadPdf = async (id) => {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `http://localhost:5000/api/bills/download/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bill.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  // 🔍 Filter logic
  const filteredBills = bills.filter((bill) => {
    const matchesShop = bill.shopName
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesAmount =
      minAmount === "" || bill.totalAmount >= Number(minAmount);

    return matchesShop && matchesAmount;
  });

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">My Bills</h2>

      {/* 🔍 Filters */}
      <div className="bill-filters">
        <input
          type="text"
          placeholder="Search by shop name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <input
          type="number"
          placeholder="Min amount"
          value={minAmount}
          onChange={(e) => setMinAmount(e.target.value)}
        />
      </div>

      {/* 🧾 Bills */}
      {filteredBills.map((bill) => (
        <div key={bill._id} className="bill-card">
          <div className="bill-info">
            <p><b>Shop:</b> {bill.shopName}</p>
            <p><b>Bill No:</b> {bill.billNumber}</p>
            <p><b>Total:</b> ₹{bill.totalAmount}</p>
          </div>

          {/* 📦 Items list */}
          {bill.items && bill.items.length > 0 && (
            <div className="bill-items">
              <p><b>Items:</b></p>
              <ul>
                {bill.items.map((item, index) => (
                  <li key={index}>
                    {item.name} — {item.qty} × ₹{item.price}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button onClick={() => downloadPdf(bill._id)}>
            Download PDF
          </button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;

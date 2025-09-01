import React, { useState, useEffect } from "react";

export default function InvoiceForm({ onSave, onUpdate, selected }) {
  const [client, setClient] = useState({ name: "", address: "" });
const [invoiceNo, setInvoiceNo] = useState("");
const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
const [taxRate, setTaxRate] = useState(10);

// Start with one empty item by default
const [items, setItems] = useState([{ description: "", qty: 1, rate: 0, amount: 0 }]);

// load selected invoice into form for editing
useEffect(() => {
  if (selected) {
    setClient(selected.client);
    setInvoiceNo(selected.invoiceNo);
    setDate(selected.date);
    setTaxRate(selected.taxRate);
    setItems(selected.items.length > 0 ? selected.items : [{ description: "", qty: 1, rate: 0, amount: 0 }]);
  }
}, [selected]);

const addItem = () => {
  setItems([...items, { description: "", qty: 1, rate: 0, amount: 0 }]);
};

const updateItem = (index, field, value) => {
  const updated = [...items];
  updated[index][field] = field === "qty" || field === "rate" ? Number(value) : value;
  updated[index].amount = updated[index].qty * updated[index].rate;
  setItems(updated);
};

const removeItem = (index) => {
  // removing the last empty row
  if (items.length === 1) return;
  setItems(items.filter((_, i) => i !== index));
};

const subtotal = items.reduce((sum, i) => sum + i.amount, 0);
const tax = subtotal * (taxRate / 100);
const total = subtotal + tax;

const handleSubmit = (e) => {
  e.preventDefault();
  const invoiceData = {
    id: selected?.id || Date.now(),
    client,
    invoiceNo,
    date,
    taxRate,
    items,
  };
  if (selected) {
    onUpdate(invoiceData);
  } else {
    onSave(invoiceData);
  }
  resetForm();
};

const resetForm = () => {
  setClient({ name: "", address: "" });
  setInvoiceNo("");
  setDate(new Date().toISOString().slice(0, 10));
  setTaxRate(10);
  setItems([{ description: "", qty: 1, rate: 0, amount: 0 }]); // ✅ Reset with one empty row
};

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow space-y-4">
      <h2 className="text-xl font-semibold">{selected ? "Edit Invoice" : "New Invoice"}</h2>

      {/* Client Details */}
      <input
        type="text"
        placeholder="Client Name"
        value={client.name}
        onChange={(e) => setClient({ ...client, name: e.target.value })}
        className="w-full border p-2 rounded outline-none shadow-none"
        required
      />
      <input
        type="text"
        placeholder="Client Address"
        value={client.address}
        onChange={(e) => setClient({ ...client, address: e.target.value })}
        className="w-full border p-2 rounded outline-none shadow-none"
      />
      <input
        type="text"
        placeholder="Invoice No"
        value={invoiceNo}
        onChange={(e) => setInvoiceNo(e.target.value)}
        className="w-full border p-2 rounded outline-none shadow-none"
        required
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full border p-2 rounded outline-none shadow-none"
        required
      />

      {/* Items Table */}
      <div>
        <h3 className="font-semibold mb-2 uppercase">Items</h3>
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2 font-normal">Description</th>
              <th className="border p-2 font-normal">Qty</th>
              <th className="border p-2 font-normal">Rate</th>
              <th className="border p-2 font-normal">Amount</th>
              <th className="border p-2 font-normal">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i}>
                <td className="border p-2">
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) => updateItem(i, "description", e.target.value)}
                    className="w-full border p-1 rounded outline-none shadow-none"
                  />
                </td>
                <td className="border p-2">
                  <input
                    type="number"
                    value={item.qty}
                    min="1"
                    onChange={(e) => updateItem(i, "qty", e.target.value)}
                    className="w-full border p-1 rounded outline-none shadow-none"
                  />
                </td>
                <td className="border p-2">
                  <input
                    type="number"
                    value={item.rate}
                    onChange={(e) => updateItem(i, "rate", e.target.value)}
                    className="w-full border p-1 rounded outline-none shadow-none"
                  />
                </td>
                <td className="border p-2 text-right">{item.amount.toFixed(2)}</td>
                <td className="border p-2 text-center">
                  <button
                    type="button"
                    onClick={() => removeItem(i)}
                    className="text-red-500 cursor-pointer"
                  >
                    ✖
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button
          type="button"
          onClick={addItem}
          className="bg-blue-500 text-white px-3 py-1 rounded mt-2 cursor-pointer"
        >
          + Add Item
        </button>
      </div>

      {/* Totals */}
      <div className="text-right space-y-1">
        <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
        <div className="flex justify-end items-center space-x-2">
          <span>Tax %:</span>
          <input
            type="number"
            value={taxRate}
            onChange={(e) => setTaxRate(Number(e.target.value))}
            className="w-[60px] border p-1 rounded outline-none shadow-none"
          />
        </div>
        <p>Tax: ₹{tax.toFixed(2)}</p>
        <p className="font-semibold text-lg">Total: ₹{total.toFixed(2)}</p>
      </div>

      {/* Actions */}
      <div className="flex space-x-2">
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded cursor-pointer">
          {selected ? "Update Invoice" : "Save Invoice"}
        </button>
        <button
          type="button"
          onClick={resetForm}
          className="bg-gray-500 text-white px-4 py-2 rounded cursor-pointer"
        >
          Reset
        </button>
      </div>
    </form>
  );
}

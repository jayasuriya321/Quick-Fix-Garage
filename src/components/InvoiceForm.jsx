import React, { useState, useEffect } from "react";

export default function InvoiceForm({ onSave, onUpdate, selected }) {
  const [client, setClient] = useState({ name: "", address: "" });
  const [invoiceNo, setInvoiceNo] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [taxRate, setTaxRate] = useState(10);
  const [items, setItems] = useState([{ description: "", qty: 1, rate: 0, amount: 0 }]);

  useEffect(() => {
    if (selected) {
      setClient(selected.client);
      setInvoiceNo(selected.invoiceNo);
      setDate(selected.date);
      setTaxRate(selected.taxRate);
      setItems(
        selected.items.length > 0
          ? selected.items
          : [{ description: "", qty: 1, rate: 0, amount: 0 }]
      );
    }
  }, [selected]);

  const addItem = () => {
    setItems([...items, { description: "", qty: 1, rate: 0, amount: 0 }]);
  };

  const updateItem = (index, field, value) => {
    const updated = [...items];
    updated[index][field] =
      field === "qty" || field === "rate" ? Number(value) : value;
    updated[index].amount = updated[index].qty * updated[index].rate;
    setItems(updated);
  };

  const removeItem = (index) => {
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
    selected ? onUpdate(invoiceData) : onSave(invoiceData);
    resetForm();
  };

  const resetForm = () => {
    setClient({ name: "", address: "" });
    setInvoiceNo("");
    setDate(new Date().toISOString().slice(0, 10));
    setTaxRate(10);
    setItems([{ description: "", qty: 1, rate: 0, amount: 0 }]);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-2xl shadow-md space-y-6 max-w-3xl mx-auto"
    >
      <h2 className="text-2xl font-semibold text-gray-800 border-b pb-2">
        {selected ? "✏️ Edit Invoice" : "🧾 New Invoice"}
      </h2>

      {/* Client Details */}
      <div className="grid md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Client Name"
          value={client.name}
          onChange={(e) => setClient({ ...client, name: e.target.value })}
          className="w-full border p-3 rounded-lg outline-none shadow-none"
          required
        />
        <input
          type="text"
          placeholder="Client Address"
          value={client.address}
          onChange={(e) => setClient({ ...client, address: e.target.value })}
          className="w-full border p-3 rounded-lg outline-none shadow-none"
        />
        <input
          type="text"
          placeholder="Invoice No"
          value={invoiceNo}
          onChange={(e) => setInvoiceNo(e.target.value)}
          className="w-full border p-3 rounded-lg outline-none shadow-none"
          required
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border p-3 rounded-lg outline-none shadow-none"
          required
        />
      </div>

      {/* Items Table */}
      <div>
        <h3 className="font-semibold mb-3 uppercase text-gray-700">
          Items
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full border rounded-lg overflow-hidden text-sm">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="border p-3">Description</th>
                <th className="border p-3">Qty</th>
                <th className="border p-3">Rate</th>
                <th className="border p-3">Amount</th>
                <th className="border p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="border p-2">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) =>
                        updateItem(i, "description", e.target.value)
                      }
                      className="w-full border p-2 rounded-lg outline-none shadow-none"
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      type="number"
                      value={item.qty}
                      min="1"
                      onChange={(e) => updateItem(i, "qty", e.target.value)}
                      className="w-full border p-2 rounded-lg outline-none shadow-none text-center"
                    />
                  </td>
                  <td className="border p-2">
                    <input
                      type="number"
                      value={item.rate}
                      onChange={(e) => updateItem(i, "rate", e.target.value)}
                      className="w-full border p-2 rounded-lg outline-none shadow-none text-center"
                    />
                  </td>
                  <td className="border p-2 text-right font-medium text-gray-700">
                    ₹{item.amount.toFixed(2)}
                  </td>
                  <td className="border p-2 text-center">
                    <button
                      type="button"
                      onClick={() => removeItem(i)}
                      className="text-red-500 hover:text-red-700 font-bold cursor-pointer"
                    >
                      ✖
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button
          type="button"
          onClick={addItem}
          className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow transition cursor-pointer"
        >
          + Add Item
        </button>
      </div>

      {/* Totals */}
      <div className="text-right space-y-2 bg-gray-50 p-4 rounded-lg">
        <p className="text-gray-700">Subtotal: ₹{subtotal.toFixed(2)}</p>
        <div className="flex justify-end items-center space-x-2">
          <span className="text-gray-700">Tax %:</span>
          <input
            type="number"
            value={taxRate}
            onChange={(e) => setTaxRate(Number(e.target.value))}
            className="w-16 border p-2 rounded-lg text-center outline-none shadow-none"
          />
        </div>
        <p className="text-gray-700">Tax: ₹{tax.toFixed(2)}</p>
        <p className="font-semibold text-xl text-gray-800">
          Total: ₹{total.toFixed(2)}
        </p>
      </div>

      {/* Actions */}
      <div className="flex space-x-3">
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg shadow transition cursor-pointer"
        >
          {selected ? "Update Invoice" : "Save Invoice"}
        </button>
        <button
          type="button"
          onClick={resetForm}
          className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg shadow transition cursor-pointer"
        >
          Reset
        </button>
      </div>
    </form>
  );
}

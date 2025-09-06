import React from "react";
import { exportPDF } from "../utils/pdf";

export default function InvoicePreview({ invoice, customer }) {
  // Dummy invoice when nothing is selected
  const dummyInvoice = {
    id: "dummy",
    invoiceNo: "INV-000",
    client: { name: "xxx", address: "xxxxxx" },
    date: new Date().toISOString().slice(0, 10),
    taxRate: 10,
    items: [
      { description: "xxx", qty: 0, rate: 0, amount: 0 },
      { description: "xxx", qty: 0, rate: 0, amount: 0 },
    ],
  };

  const isDummy = !invoice;
  const currentInvoice = invoice || dummyInvoice;

  const subtotal = currentInvoice.items.reduce((sum, i) => sum + i.amount, 0);
  const tax = subtotal * (currentInvoice.taxRate / 100);
  const total = subtotal + tax;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Invoice Content */}
      <div
        className="bg-white p-8 rounded-2xl shadow-lg border"
        id={`invoice-preview-${currentInvoice.id}`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <h2 className="text-2xl font-semibold text-gray-800">
            Invoice #{currentInvoice.invoiceNo}
          </h2>
          <p className="text-sm text-gray-500">
            Date: <span className="font-medium">{currentInvoice.date}</span>
          </p>
        </div>

        {/* Customer Info */}
        <div className="mb-6">
          <p className="text-gray-700">
            <span className="font-semibold">Customer:</span>{" "}
            {customer?.client?.name || currentInvoice.client.name}
          </p>
          <p className="text-gray-700">
            <span className="font-semibold">Address:</span>{" "}
            {customer?.client?.address || currentInvoice.client.address}
          </p>
        </div>

        {/* Items Table */}
        <div className="overflow-x-auto">
          <table className="w-full border rounded-lg text-sm">
            <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="border p-3 text-left">Description</th>
                <th className="border p-3 text-center">Qty</th>
                <th className="border p-3 text-center">Rate</th>
                <th className="border p-3 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {currentInvoice.items.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    className="border p-4 text-center text-gray-400 italic"
                  >
                    No items added
                  </td>
                </tr>
              ) : (
                currentInvoice.items.map((item, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="border p-3">{item.description}</td>
                    <td className="border p-3 text-center">{item.qty}</td>
                    <td className="border p-3 text-center">₹{item.rate}</td>
                    <td className="border p-3 text-right font-medium">
                      ₹{item.amount}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="mt-6 text-right space-y-1">
          <p className="text-gray-700">Subtotal: ₹{subtotal.toFixed(2)}</p>
          <p className="text-gray-700">
            Tax ({currentInvoice.taxRate}%): ₹{tax.toFixed(2)}
          </p>
          <p className="text-xl font-bold text-gray-900">
            Total: ₹{total.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Export PDF Button - Always Visible */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={() =>
            !isDummy &&
            exportPDF(
              `invoice-preview-${currentInvoice.id}`,
              `${currentInvoice.invoiceNo}.pdf`
            )
          }
          disabled={isDummy}
          className={`no-print px-6 py-2 rounded-lg shadow transition flex items-center gap-2 ${
            isDummy
              ? "bg-gray-400 text-gray-200 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700 text-white cursor-pointer"
          }`}
        >
          <span>Export PDF</span>
        </button>
      </div>
    </div>
  );
}

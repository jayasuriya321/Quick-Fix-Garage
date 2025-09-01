import React from "react";
import { exportPDF } from "../utils/pdf";

export default function InvoicePreview({ invoice, customer }) {
  // Dummy invoice data if nothing is selected
  const dummyInvoice = {
    id: "dummy",
    invoiceNo: "INV-000",
    client: { name: "Client", address: "123 Street, Coimbatore" },
    date: new Date().toISOString().slice(0, 10),
    taxRate: 10,
    items: [
      { description: "Break Repair", qty: 1, rate: 600, amount: 600 },
      { description: "Suspension Oil Change", qty: 1, rate: 350, amount: 350 },
    ],
  };

  const isDummy = !invoice;
  const currentInvoice = invoice || dummyInvoice;

  const subtotal = currentInvoice.items.reduce((sum, i) => sum + i.amount, 0);
  const tax = subtotal * (currentInvoice.taxRate / 100);
  const total = subtotal + tax;

  return (
    <div
      className="bg-white p-4 rounded shadow font-display"
      id={`invoice-preview-${currentInvoice.id}`}
    >
      <h2 className="text-xl font-semibold mb-4">
        Invoice #{currentInvoice.invoiceNo}
      </h2>

      {/* Customer Info */}
      <p>
        <strong className="font-semibold">Customer:</strong>{" "}
        {customer?.client?.name || currentInvoice.client.name}
      </p>
      <p>
        <strong className="font-semibold">Address:</strong>{" "}
        {customer?.client?.address || currentInvoice.client.address}
      </p>
      <p>
        <strong className="font-semibold">Date:</strong> {currentInvoice.date}
      </p>

      {/* Items Table */}
      <table className="w-full border mt-4">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2 font-normal">Description</th>
            <th className="border p-2 font-normal">Qty</th>
            <th className="border p-2 font-normal">Rate</th>
            <th className="border p-2 font-normal">Amount</th>
          </tr>
        </thead>
        <tbody>
          {currentInvoice.items.length === 0 ? (
            <tr>
              <td colSpan="4" className="border p-2 text-center text-gray-500">
                No items added
              </td>
            </tr>
          ) : (
            currentInvoice.items.map((item, i) => (
              <tr key={i}>
                <td className="border p-2">{item.description}</td>
                <td className="border p-2">{item.qty}</td>
                <td className="border p-2">{item.rate}</td>
                <td className="border p-2">{item.amount}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Totals */}
      <div className="text-right mt-4">
        <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
        <p>Tax ({currentInvoice.taxRate}%): ₹{tax.toFixed(2)}</p>
        <p className="font-semibold text-lg">Total: ₹{total.toFixed(2)}</p>
      </div>

      {/* Export PDF — hidden for dummy */}
      {!isDummy && (
        <button
          onClick={() =>
            exportPDF(
              `invoice-preview-${currentInvoice.id}`,
              `${currentInvoice.invoiceNo}.pdf`
            )
          }
          className="bg-green-600 text-white px-4 py-2 rounded mt-4 no-print cursor-pointer"
        >
          Export PDF
        </button>
      )}
    </div>
  );
}

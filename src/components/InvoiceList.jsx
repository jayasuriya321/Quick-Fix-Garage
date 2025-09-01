import React from "react";

export default function InvoiceList({ customers, onSelect, onDelete, selected }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Saved Customers & Invoices</h2>
      {customers.length === 0 ? (
        <p className="text-gray-500">No invoices yet.</p>
      ) : (
        <div className="space-y-4">
          {customers.map((cust, cIdx) => (
            <div key={cIdx} className="border rounded p-3">
              <h3 className="font-bold text-lg">{cust.client.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{cust.client.address}</p>

              {cust.invoices.length === 0 ? (
                <p className="text-gray-400 text-sm">No invoices</p>
              ) : (
                <ul className="space-y-2">
                  {cust.invoices.map((inv) => (
                    <li
                      key={inv.id}
                      className={`flex justify-between items-center border p-2 rounded cursor-pointer transition
                        ${
                          selected?.id === inv.id
                            ? "bg-blue-100 border-blue-400"
                            : "hover:bg-gray-100"
                        }`}
                      onClick={() => onSelect(inv, cust)}
                    >
                      <span>
                        {inv.invoiceNo} — {inv.date}
                      </span>
                      <div className="space-x-4">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelect(inv, cust);
                          }}
                          className="text-blue-500 cursor-pointer"
                        >
                          View
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDelete(inv.id, cust.client.name);
                          }}
                          className="text-red-500 cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

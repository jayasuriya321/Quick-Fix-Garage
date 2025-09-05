import React from "react";

export default function InvoiceList({ customers, onSelect, onDelete, selected }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h2 className="text-2xl font-semibold text-gray-800 border-b pb-3 mb-4">
        📂 Saved Customers & Invoices
      </h2>

      {customers.length === 0 ? (
        <p className="text-gray-500 italic text-center py-4">
          No invoices yet.
        </p>
      ) : (
        <div className="space-y-6">
          {customers.map((cust, cIdx) => (
            <div
              key={cIdx}
              className="border rounded-xl p-4 shadow-sm hover:shadow-md transition"
            >
              {/* Customer Info */}
              <h3 className="font-semibold text-lg text-gray-800">
                {cust.client.name}
              </h3>
              <p className="text-sm text-gray-500 mb-3">
                {cust.client.address || "No address provided"}
              </p>

              {/* Invoices */}
              {cust.invoices.length === 0 ? (
                <p className="text-gray-400 text-sm italic">No invoices</p>
              ) : (
                <ul className="space-y-2">
                  {cust.invoices.map((inv) => (
                    <li
                      key={inv.id}
                      onClick={() => onSelect(inv, cust)}
                      className={`flex justify-between items-center p-3 rounded-lg border cursor-pointer transition
                        ${
                          selected?.id === inv.id
                            ? "bg-blue-50 border-blue-400 shadow-inner"
                            : "hover:bg-gray-50"
                        }`}
                    >
                      <span className="text-gray-700 font-medium">
                        {inv.invoiceNo} —{" "}
                        <span className="text-gray-500 text-sm">{inv.date}</span>
                      </span>

                      <div className="space-x-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelect(inv, cust);
                          }}
                          className="text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
                        >
                          View
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDelete(inv.id, cust.client.name);
                          }}
                          className="text-red-600 hover:text-red-800 font-medium cursor-pointer"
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

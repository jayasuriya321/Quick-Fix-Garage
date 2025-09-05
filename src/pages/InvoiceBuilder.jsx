import React, { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import InvoiceForm from "../components/InvoiceForm";
import InvoiceList from "../components/InvoiceList";
import InvoicePreview from "../components/InvoicePreview";

export default function InvoiceBuilder() {
  const [customers, setCustomers] = useLocalStorage("customers", []);
  const [selected, setSelected] = useState(null);

  const addInvoice = (invoice) => {
    setCustomers((prev) => {
      const existing = prev.find((c) => c.client.name === invoice.client.name);
      if (existing) {
        return prev.map((c) =>
          c.client.name === invoice.client.name
            ? { ...c, invoices: [...c.invoices, invoice] }
            : c
        );
      } else {
        return [
          ...prev,
          { customerId: Date.now(), client: invoice.client, invoices: [invoice] },
        ];
      }
    });
  };

  const updateInvoice = (updatedInvoice) => {
    setCustomers((prev) =>
      prev.map((c) => ({
        ...c,
        invoices: c.invoices.map((inv) =>
          inv.id === updatedInvoice.id ? updatedInvoice : inv
        ),
      }))
    );
    setSelected(updatedInvoice);
  };

  const deleteInvoice = (id) => {
    setCustomers((prev) =>
      prev
        .map((c) => ({
          ...c,
          invoices: c.invoices.filter((inv) => inv.id !== id),
        }))
        .filter((c) => c.invoices.length > 0)
    );
    if (selected && selected.id === id) setSelected(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-4 sm:p-6 font-display">
      {/* App Header */}
      <header className="mb-8 text-center">
        <h1 className="text-2xl sm:text-4xl font-bold text-gray-800 tracking-wide">
          🚗 Quick Fix Garage
        </h1>
        <p className="text-gray-500 mt-2 text-sm sm:text-base">
          Manage your invoices with ease
        </p>
      </header>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {/* Left Section */}
        <div className="space-y-6 xl:col-span-2">
          <InvoiceForm
            onSave={addInvoice}
            onUpdate={updateInvoice}
            selected={selected}
          />
          <InvoiceList
            customers={customers}
            onSelect={setSelected}
            onDelete={deleteInvoice}
            selected={selected}
          />
        </div>

        {/* Right Section */}
        <div className="xl:col-span-2">
          <InvoicePreview invoice={selected} />
        </div>
      </div>
    </div>
  );
}

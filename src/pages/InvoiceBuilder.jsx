import React, { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import InvoiceForm from "../components/InvoiceForm";
import InvoiceList from "../components/InvoiceList";
import InvoicePreview from "../components/InvoicePreview";

export default function InvoiceBuilder() {
  // store customers -> each customer has multiple invoices
  const [customers, setCustomers] = useLocalStorage("customers", []);
  const [selected, setSelected] = useState(null); // selected invoice

  const addInvoice = (invoice) => {
    setCustomers((prev) => {
      const existing = prev.find((c) => c.client.name === invoice.client.name);

      if (existing) {
        // add to existing customer
        return prev.map((c) =>
          c.client.name === invoice.client.name
            ? { ...c, invoices: [...c.invoices, invoice] }
            : c
        );
      } else {
        // new customer entry
        return [...prev, { customerId: Date.now(), client: invoice.client, invoices: [invoice] }];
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
        .filter((c) => c.invoices.length > 0) // remove customer if no invoices left
    );

    if (selected && selected.id === id) setSelected(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 font-display font-normal">
        <h1 className="text-3xl font-semibold mb-8 text-center underline underline-offset-4">Quick Fix Garage</h1>
        <div className="grid md:grid-cols-4 gap-6">
      <div className="space-y-6 md:col-span-2">
        <InvoiceForm onSave={addInvoice} onUpdate={updateInvoice} selected={selected} />
        <InvoiceList customers={customers} onSelect={setSelected} onDelete={deleteInvoice} selected={selected} />
      </div>
      <div className="md:col-span-2">
        <InvoicePreview invoice={selected} />
      </div>
      </div>
    </div>
  );
}

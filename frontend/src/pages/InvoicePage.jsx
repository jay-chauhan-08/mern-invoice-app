import { useState } from "react"
import InvoiceForm from "../components/InvoiceForm"
import ItemsTable from "../components/ItemsTable"
import AddItemModal from "../components/AddItemModal"
import InvoiceActions from "../components/InvoiceActions"
import TotalsSection from "../components/TotalSelection"

export default function InvoicePage() {
  const [items, setItems] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [tax, setTax] = useState(0)

  const [invoiceData, setInvoiceData] = useState({
    issuedTo: "",
    address: "",
    invoiceNo: "",
    issueDate: "",
    dueDate: ""
  })

  const addItem = (item) => {
    setItems([...items, item])
  }

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  )

  const taxAmount = total * (tax / 100)

  const grandTotal = total + taxAmount
  

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="bg-white max-w-4xl mx-auto p-8 rounded-xl shadow-lg">

        <InvoiceForm
          invoiceData={invoiceData}
          setInvoiceData={setInvoiceData}
        />

        <ItemsTable items={items} setItems={setItems} />

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
        >
          + Add Item
        </button>

        <TotalsSection
        total={total}
        tax={tax}
        setTax={setTax}
        taxAmount={taxAmount}
        grandTotal={grandTotal}
      />

        <InvoiceActions invoiceData={invoiceData} items={items} />

        {showModal && (
          <AddItemModal
            onClose={() => setShowModal(false)}
            onAdd={addItem}
          />
        )}

      </div>
    </div>
  )
}
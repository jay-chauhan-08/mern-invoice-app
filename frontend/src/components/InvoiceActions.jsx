
import { generateInvoicePDF, createInvoice } from "../services/invoiceService"


export default function InvoiceActions({ invoiceData, items }) {

  const handleSave = async () => {
    try {
      const res = await createInvoice({
        ...invoiceData,
        items
      })

      console.log(res)
      alert("Invoice Saved Successfully")
    } catch (error) {
      console.error(error)
      alert("Failed to save invoice")
    }
  }

  const handlePreview = async () => {
    const pdfData = await generateInvoicePDF({
      ...invoiceData,
      items
    })

    const file = new Blob([pdfData], { type: "application/pdf" })
    window.open(URL.createObjectURL(file))
  }

  return (
    <div className="mt-6 flex gap-4">
       <button
        onClick={handleSave}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Save Invoice
      </button>
      <button onClick={handlePreview} className="bg-purple-600 text-white px-4 py-2 rounded">
        Preview PDF
      </button>
    </div>
  )
}
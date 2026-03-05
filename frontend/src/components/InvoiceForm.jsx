export default function InvoiceForm({ invoiceData, setInvoiceData }) {

  const handleChange = (e) => {
    setInvoiceData({
      ...invoiceData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <>
      <h1 className="text-4xl font-light tracking-widest text-center mb-10">
        INVOICE
      </h1>

      <div className="flex flex-row justify-between">

        <div className="flex flex-col gap-3">

          <label>Issued To</label>
          <input name="issuedTo" onChange={handleChange} className="border rounded-lg w-80 h-8 pl-2" />

          <label>Address</label>
          <textarea name="address" onChange={handleChange} className="border rounded-lg w-80 h-8 pl-2" />
        </div>
        

        <div className="flex flex-col gap-3">

          <label>Invoice No</label>
          <input name="invoiceNo" onChange={handleChange} className="border rounded-lg w-80 h-8 pl-2" />

          <label>Issue Date</label>
          <input type="date" name="issueDate" onChange={handleChange} className="border rounded-lg w-80 h-8 pl-2" />

          <label>Due Date</label>
          <input type="date" name="dueDate" onChange={handleChange} className="border rounded-lg w-80 h-8 pl-2" />
        </div>
        

      </div>
    </>
  )
}
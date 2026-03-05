export default function TotalsSection({
  total,
  tax,
  setTax,
  taxAmount,
  grandTotal,
}) {

  return (
    <div className="mt-6 border-t pt-4">

      <div className="flex justify-between mb-2">
        <span>Total</span>
        <span>₹ {total}</span>
      </div>

      <div className="flex justify-between mb-2">

        <span>Tax (%)</span>

        <input
          type="number"
          value={tax}
          onChange={(e) => setTax(Number(e.target.value))}
          className="border p-1 w-20"
        />

      </div>

      <div className="flex justify-between mb-2">
        <span>Tax Amount</span>
        <span>₹ {taxAmount}</span>
      </div>

      <div className="flex justify-between mb-2 font-bold">
        <span>Grand Total</span>
        <span>₹ {grandTotal}</span>
      </div>

    </div>
  )
}
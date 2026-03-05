import { useState } from "react"

export default function AddItemModal({ onClose, onAdd }) {

  const [item, setItem] = useState({
    name: "",
    price: "",
    quantity: ""
  })

  const handleChange = (e) => {
    setItem({ ...item, [e.target.name]: e.target.value })
  }


  const handleSubmit = () => {
    onAdd({
      ...item,
      price: Number(item.price),
      quantity: Number(item.quantity)
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 backdrop-blur-sm opacity-100 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-96 border">
        <h2 className="text-xl mb-4">Add Item</h2>

        <input name="name" placeholder="Item Name" onChange={handleChange} className="border mb-2 px-2 rounded-lg" />
        <input type="number" name="price" placeholder="Price" onChange={handleChange} className="border mb-2 px-2 rounded-lg" />
        <input type="number" name="quantity" placeholder="Quantity" onChange={handleChange} className="border mb-2 px-2 rounded-lg" />

        <div className="flex justify-end gap-2">
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleSubmit} className="bg-blue-600 text-white px-3 py-1 rounded">
            Add
          </button>
        </div>
      </div>
    </div>
  )
}
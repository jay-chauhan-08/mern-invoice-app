export default function ItemsTable({ items, setItems }) {


  const handleDelete = (index) => {
    const updatedItems = items.filter((_, i) => i !== index)
    setItems(updatedItems)
  }

  // UPDATE FUNCTION (example: update with prompt)
  const handleUpdate = (index) => {
    const newName = prompt("Enter new item name:", items[index].name)
    const newPrice = prompt("Enter new price:", items[index].price)
    const newQty = prompt("Enter new quantity:", items[index].quantity)

    if (newName && newPrice && newQty) {
      const updatedItems = [...items]
      updatedItems[index] = {
        name: newName,
        price: Number(newPrice),
        quantity: Number(newQty)
      }
      setItems(updatedItems)
    }
  }

  return (
    <table className="w-full mt-8 border">
      <thead className="bg-gray-200">
        <tr>
          <th className="p-2">Item</th>
          <th>Price</th>
          <th>Qty</th>
          <th>Total</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, index) => (
          <tr key={index} className="text-center border-t">
            <td>{item.name}</td>
            <td>{item.price}</td>
            <td>{item.quantity}</td>
            <td>{item.price * item.quantity}</td>
            <td className="space-x-2">
              <button
                onClick={() => handleUpdate(index)}
                className="bg-blue-500 text-white px-1 py-0.5 my-1 rounded"
              >
                Update
              </button>

              <button
                onClick={() => handleDelete(index)}
                className="bg-red-500 text-white px-1 py-0.5 my-1 rounded"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
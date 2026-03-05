import mongoose from "mongoose"

const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Item name is required"],
    trim: true
  },
  price: {
    type: Number,
    required: [true, "Item price is required"],
    min: [0, "Price cannot be negative"]
  },
  quantity: {
    type: Number,
    required: [true, "Item quantity is required"],
    min: [1, "Quantity must be at least 1"]
  }
})

const invoiceSchema = new mongoose.Schema(
  {
    issuedTo: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true
    },

    address: {
      type: String,
      required: [true, "Address is required"],
      trim: true
    },

    invoiceNo: {
      type: String,
      required: [true, "Invoice number is required"],
      unique: true,
      trim: true
    },

    issueDate: {
      type: Date,
      required: [true, "Issue date is required"]
    },

    dueDate: {
      type: Date,
      required: [true, "Due date is required"]
    },

    items: {
      type: [itemSchema],
      validate: {
        validator: function (value) {
          return value.length > 0
        },
        message: "Invoice must have at least one item"
      }
    }
  },
  {
    timestamps: true
  }
)

export default mongoose.model("Invoice", invoiceSchema)
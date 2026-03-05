import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDB } from "./config/db.js"
import invoiceRoutes from "./routes/invoiceRoutes.js"

dotenv.config()

const port = process.env.PORT

const app = express()

connectDB()

app.use(cors())
app.use(express.json())

app.use("/api/invoices", invoiceRoutes)

app.listen(port, () => {
  console.log(`Server running on port ${port}`)
})
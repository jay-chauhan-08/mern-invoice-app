import express from "express"
import {
  createInvoice,
  getInvoices,
  updateInvoice,
  deleteInvoice,
  generatePDF
} from "../controllers/invoiceController.js"

const router = express.Router()

router.post("/", createInvoice)
router.get("/", getInvoices)
router.put("/:id", updateInvoice)
router.delete("/:id", deleteInvoice)
router.post("/pdf", generatePDF)

export default router
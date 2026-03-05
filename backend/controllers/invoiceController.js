import Invoice from "../models/Invoice.js"
import PDFDocument from "pdfkit"


export const createInvoice = async (req, res) => {

  try {

    const { issuedTo, address, invoiceNo, issueDate, dueDate, items } = req.body

    const invoice = new Invoice({
      issuedTo,
      address,
      invoiceNo,
      issueDate,
      dueDate,
      items
    })

    const savedInvoice = await invoice.save()

    res.status(201).json({
      success: true,
      data: savedInvoice
    })

  } catch (error) {

    console.error("Save Invoice Error:", error)

    res.status(500).json({
      message: "Server Error",
      error: error.message
    })

  }

}

export const getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find()

    res.status(200).json({
      success: true,
      data: invoices
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const updateInvoice = async (req, res) => {
  try {
    const updated = await Invoice.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found"
      })
    }

    res.status(200).json({
      success: true,
      data: updated
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const deleteInvoice = async (req, res) => {
  try {
    const deleted = await Invoice.findByIdAndDelete(req.params.id)

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Invoice not found"
      })
    }

    res.status(200).json({
      success: true,
      message: "Invoice deleted successfully"
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const generatePDF = async (req, res) => {
  try {
    const {
      issuedTo,
      address,
      invoiceNo,
      issueDate,
      dueDate,
      items
    } = req.body

    if (!issuedTo || !invoiceNo || !items || !Array.isArray(items)) {
      return res.status(400).json({
        success: false,
        message: "Missing required invoice data"
      })
    }

    const doc = new PDFDocument({ margin: 50 })

    res.setHeader("Content-Type", "application/pdf")
    res.setHeader(
      "Content-Disposition",
      `inline; filename=invoice-${invoiceNo}.pdf`
    )

    doc.pipe(res)

    doc
      .fontSize(28)
      .font("Helvetica")
      .text("INVOICE", { align: "right" })

    doc.moveDown(2)

    doc
      .fontSize(10)
      .font("Helvetica-Bold")
      .text("ISSUED TO:")

    doc
      .font("Helvetica")
      .text(issuedTo || "")
      .text(address || "")

    doc.moveUp(3)

    doc
      .font("Helvetica-Bold")
      .text(`INVOICE NO: `, 350, 120, { continued: true })
      .font("Helvetica")
      .text(invoiceNo || "")

    doc
      .font("Helvetica-Bold")
      .text(`DATE: `, 350, 140, { continued: true })
      .font("Helvetica")
      .text(issueDate || "")

    doc
      .font("Helvetica-Bold")
      .text(`DUE DATE: `, 350, 160, { continued: true })
      .font("Helvetica")
      .text(dueDate || "")

    doc.moveDown(4)

    const tableTop = 250

    doc
      .font("Helvetica-Bold")
      .fontSize(10)
      .text("DESCRIPTION", 50, tableTop)
      .text("UNIT PRICE", 300, tableTop)
      .text("QTY", 400, tableTop)
      .text("TOTAL", 450, tableTop)

    doc
      .moveTo(50, tableTop + 15)
      .lineTo(550, tableTop + 15)
      .stroke()

    let position = tableTop + 30
    let subtotal = 0

    items.forEach((item) => {
      const price = Number(item.price) || 0
      const quantity = Number(item.quantity) || 0
      const total = price * quantity

      subtotal += total

      doc
        .font("Helvetica")
        .fontSize(10)
        .text(item.name || "", 50, position)
        .text(price.toString(), 300, position)
        .text(quantity.toString(), 400, position)
        .text(total.toFixed(2), 450, position)

      position += 20
    })

    const tax = subtotal * 0.1
    const grandTotal = subtotal + tax

    doc
      .moveTo(300, position + 10)
      .lineTo(550, position + 10)
      .stroke()

    position += 25

    doc
      .font("Helvetica-Bold")
      .text("SUBTOTAL", 350, position)
      .font("Helvetica")
      .text(subtotal.toFixed(2), 450, position)

    position += 20

    doc
      .font("Helvetica-Bold")
      .text("Tax (10%)", 350, position)
      .font("Helvetica")
      .text(tax.toFixed(2), 450, position)

    position += 20

    doc
      .font("Helvetica-Bold")
      .fontSize(12)
      .text("TOTAL", 350, position)
      .text(grandTotal.toFixed(2), 450, position)

    doc.end()

  } catch (error) {
    console.error("PDF Generation Error:", error)

    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        message: "Failed to generate invoice PDF",
        error: error.message
      })
    }
  }
}
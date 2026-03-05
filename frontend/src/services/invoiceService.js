import axios from "axios"

const API = axios.create({
  baseURL: "http://localhost:5000/api/invoices"
})

/* ===============================
   CREATE INVOICE
================================= */
export const createInvoice = async (data) => {
  const response = await API.post("/", data)
  return response.data
}

/* ===============================
   GET ALL INVOICES
================================= */
export const getInvoices = async () => {
  const response = await API.get("/")
  return response.data
}

/* ===============================
   UPDATE INVOICE
================================= */
export const updateInvoice = async (id, data) => {
  const response = await API.put(`/${id}`, data)
  return response.data
}

/* ===============================
   DELETE INVOICE
================================= */
export const deleteInvoice = async (id) => {
  const response = await API.delete(`/${id}`)
  return response.data
}

/* ===============================
   GENERATE PDF
================================= */
export const generateInvoicePDF = async (data) => {
  const response = await API.post("/pdf", data, {
    responseType: "blob"
  })

  return response.data
}
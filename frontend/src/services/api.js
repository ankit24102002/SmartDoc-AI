import axios from 'axios'

const http = axios.create({
  baseURL: 'http://localhost:8000',
})

export async function uploadDocument(file) {
  const form = new FormData()
  form.append('file', file)
  const { data } = await http.post('/api/documents/upload', form)
  return data
}

export async function fetchDocuments() {
  const { data } = await http.get('/api/documents/')
  return data.documents
}

export async function deleteDocument(docName) {
  const { data } = await http.delete(`/api/documents/${encodeURIComponent(docName)}`)
  return data
}

export async function askQuestion(question) {
  const { data } = await http.post('/api/query/', { question })
  return data
}

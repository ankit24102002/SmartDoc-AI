import { useEffect, useState } from 'react'
import UploadPanel from './components/UploadPanel'
import ChatWindow from './components/ChatWindow'
import { fetchDocuments, uploadDocument, deleteDocument, askQuestion } from './services/api'

export default function App() {
  const [documents, setDocuments] = useState([])
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchDocuments()
      .then(setDocuments)
      .catch(() => {})
  }, [])

  async function handleUpload(file) {
    setIsUploading(true)
    setError(null)
    try {
      await uploadDocument(file)
      const docs = await fetchDocuments()
      setDocuments(docs)
    } catch (err) {
      setError(err.response?.data?.detail || 'Upload failed. Make sure the backend is running.')
    } finally {
      setIsUploading(false)
    }
  }

  async function handleDelete(docName) {
    try {
      await deleteDocument(docName)
      setDocuments((prev) => prev.filter((d) => d !== docName))
    } catch {
      setError('Failed to delete document.')
    }
  }

  async function handleSend(question) {
    setMessages((prev) => [...prev, { role: 'user', content: question }])
    setIsLoading(true)
    setError(null)
    try {
      const result = await askQuestion(question)
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: result.answer, sources: result.sources },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Something went wrong. Please try again.', sources: [] },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-screen">
      <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <span className="font-semibold text-slate-800 text-lg">SmartDoc AI</span>
        </div>
        <span className="text-xs text-slate-400">{documents.length} document{documents.length !== 1 ? 's' : ''} loaded</span>
      </header>

      {error && (
        <div className="bg-red-50 border-b border-red-200 px-6 py-2 text-sm text-red-700">
          {error}
          <button onClick={() => setError(null)} className="ml-3 underline">dismiss</button>
        </div>
      )}

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-72 shrink-0 border-r border-slate-200 bg-slate-50 overflow-hidden flex flex-col">
          <UploadPanel
            documents={documents}
            onUpload={handleUpload}
            onDelete={handleDelete}
            isUploading={isUploading}
          />
        </aside>

        <main className="flex-1 overflow-hidden bg-slate-50">
          <ChatWindow
            messages={messages}
            isLoading={isLoading}
            onSend={handleSend}
          />
        </main>
      </div>
    </div>
  )
}

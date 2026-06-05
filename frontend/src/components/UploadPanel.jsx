import { useRef, useState } from 'react'

export default function UploadPanel({ documents, onUpload, onDelete, isUploading }) {
  const inputRef = useRef(null)
  const [dragOver, setDragOver] = useState(false)

  function handleFiles(files) {
    const file = files[0]
    if (!file) return
    onUpload(file)
  }

  function handleDrop(e) {
    e.preventDefault()
    setDragOver(false)
    handleFiles(e.dataTransfer.files)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 py-4 border-b border-slate-200 bg-white">
        <h2 className="font-semibold text-slate-800">Documents</h2>
        <p className="text-xs text-slate-400 mt-0.5">PDF, DOCX, or TXT</p>
      </div>

      <div className="px-4 py-4">
        <div
          onDrop={handleDrop}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
          onDragLeave={() => setDragOver(false)}
          onClick={() => inputRef.current?.click()}
          className={`
            cursor-pointer rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors
            ${dragOver ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50'}
          `}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.docx,.doc,.txt"
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
          {isUploading ? (
            <div className="flex flex-col items-center gap-2">
              <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-sm text-slate-500">Processing...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-1">
              <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M12 16v-8m0 0l-3 3m3-3l3 3M6 20h12a2 2 0 002-2V8l-4-4H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-sm font-medium text-slate-600">Click or drag a file here</p>
              <p className="text-xs text-slate-400">PDF, DOCX, TXT</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4">
        {documents.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-4">No documents uploaded yet</p>
        ) : (
          <ul className="space-y-2">
            {documents.map((doc) => (
              <li
                key={doc}
                className="flex items-center justify-between gap-2 rounded-lg bg-white border border-slate-200 px-3 py-2.5"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <svg className="w-4 h-4 text-blue-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd"
                      d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                      clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-slate-700 truncate">{doc}</span>
                </div>
                <button
                  onClick={() => onDelete(doc)}
                  className="shrink-0 text-slate-400 hover:text-red-500 transition-colors"
                  title="Remove document"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

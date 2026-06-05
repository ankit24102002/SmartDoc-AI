import SourceCard from './SourceCard'

export default function MessageBubble({ message }) {
  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[75%] rounded-2xl rounded-tr-sm bg-blue-600 px-4 py-2.5 text-white text-sm leading-relaxed">
          {message.content}
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-start">
      <div className="max-w-[85%]">
        <div className="rounded-2xl rounded-tl-sm bg-white border border-slate-200 px-4 py-2.5 text-slate-800 text-sm leading-relaxed shadow-sm">
          {message.content}
        </div>
        {message.sources && message.sources.length > 0 && (
          <div className="mt-1">
            <p className="text-xs text-slate-400 mb-1 ml-1">Sources</p>
            {message.sources.map((source, idx) => (
              <SourceCard key={idx} source={source} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

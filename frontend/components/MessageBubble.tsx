'use client'
import { Message } from '@/lib/types'
import ReactMarkdown from 'react-markdown'
import ProductCard from './ProductCard'
import PriceChart from './PriceChart'
import { Bot, User } from 'lucide-react'

export default function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === 'user'

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${isUser ? 'bg-blue-500' : 'bg-orange-500'}`}>
        {isUser ? <User size={14} className="text-white" /> : <Bot size={14} className="text-white" />}
      </div>

      <div className={`max-w-[80%] ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-2`}>
        {/* 图片预览 */}
        {message.imagePreview && (
          <img src={message.imagePreview} alt="上传图片" className="max-w-48 rounded-xl border" />
        )}

        {/* 文本内容 */}
        {message.content && (
          <div className={`px-4 py-2.5 rounded-2xl text-sm ${
            isUser
              ? 'bg-blue-500 text-white rounded-tr-sm'
              : 'bg-white border border-gray-200 text-gray-800 rounded-tl-sm'
          }`}>
            {isUser ? (
              <p>{message.content}</p>
            ) : (
              <ReactMarkdown
                components={{
                  p: ({children}) => <p className="mb-1 last:mb-0">{children}</p>,
                  ul: ({children}) => <ul className="list-disc pl-4 mb-1">{children}</ul>,
                  ol: ({children}) => <ol className="list-decimal pl-4 mb-1">{children}</ol>,
                  strong: ({children}) => <strong className="font-semibold">{children}</strong>,
                  table: ({children}) => <table className="text-xs border-collapse w-full my-1">{children}</table>,
                  th: ({children}) => <th className="border border-gray-300 px-2 py-1 bg-gray-50">{children}</th>,
                  td: ({children}) => <td className="border border-gray-300 px-2 py-1">{children}</td>,
                }}
              >
                {message.content}
              </ReactMarkdown>
            )}
          </div>
        )}

        {/* 商品列表 */}
        {message.products && message.products.length > 0 && (
          <div className="w-full space-y-2">
            {message.products.map((p, i) => (
              <ProductCard key={i} product={p} />
            ))}
          </div>
        )}

        {/* 比价图表 */}
        {message.priceComparison && (
          <div className="w-full">
            <PriceChart data={message.priceComparison} />
          </div>
        )}
      </div>
    </div>
  )
}

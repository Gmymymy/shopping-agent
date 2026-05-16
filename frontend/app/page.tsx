'use client'
import { useState, useRef, useCallback, useEffect } from 'react'
import { useDropzone } from 'react-dropzone'
import { Send, ImagePlus, X, Loader2 } from 'lucide-react'
import MessageBubble from '@/components/MessageBubble'
import FilterTags from '@/components/FilterTags'
import { Message, Filter } from '@/lib/types'
import { uploadImage, sendChat } from '@/lib/api'

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      content: '👋 你好！我是你的智能导购助手。\n\n你可以：\n- 📷 **上传图片**找同款商品\n- 💬 **描述需求**让我推荐\n- 💰 **询问比价**看哪里更便宜\n- 🔍 **自然语言筛选**比如"500以内的蓝牙耳机"'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState<Filter[]>([])
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const onDrop = useCallback((files: File[]) => {
    const file = files[0]
    if (!file) return
    setImageFile(file)
    setImagePreview(URL.createObjectURL(file))
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    maxFiles: 1,
    noClick: true
  })

  const removeImage = () => { setImageFile(null); setImagePreview('') }
  const removeFilter = (key: string) => setFilters(prev => prev.filter(f => f.key !== key))
  const filtersObj = filters.reduce((acc, f) => ({ ...acc, [f.key]: f.value }), {})

  const handleSend = async () => {
    if (!input.trim() && !imageFile) return
    if (loading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      imagePreview: imagePreview || undefined
    }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    const assistantId = (Date.now() + 1).toString()
    setMessages(prev => [...prev, { id: assistantId, role: 'assistant', content: '' }])

    try {
      let finalMessage = input.trim()
      if (imageFile) {
        const result = await uploadImage(imageFile)
        const rec = result.recognition
        finalMessage = `${finalMessage || '帮我找这个商品的同款'} [图片识别：${rec.name}，${rec.search_query}]`
        setImageFile(null); setImagePreview('')
      }

      const history = messages.slice(-6).map(m => ({ role: m.role, content: m.content }))

      const result = await sendChat(finalMessage, history, filtersObj)
      setMessages(prev => prev.map(m => m.id === assistantId ? {
        ...m,
        content: result.text,
        products: result.products || undefined,
        priceComparison: result.price_comparison || undefined
      } : m))
    } catch (e) {
      const errMsg = e instanceof Error ? e.message : String(e)
      setMessages(prev => prev.map(m =>
        m.id === assistantId ? { ...m, content: `❌ 错误：${errMsg}` } : m
      ))
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50" {...getRootProps()}>
      <input {...getInputProps()} />
      <header className="bg-white border-b px-4 py-3 flex items-center gap-3 shadow-sm">
        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-lg">🛍️</div>
        <div>
          <h1 className="font-bold text-gray-900">智能导购助手</h1>
          <p className="text-xs text-gray-500">RAG + 多模态 · 支持图片识别比价</p>
        </div>
        {isDragActive && <div className="ml-auto text-sm text-orange-500 font-medium animate-pulse">📷 松开上传图片</div>}
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map(msg => <MessageBubble key={msg.id} message={msg} />)}
        {loading && messages[messages.length - 1]?.content === '' && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center">
              <Loader2 size={14} className="text-white animate-spin" />
            </div>
            <div className="bg-white border border-gray-200 px-4 py-2.5 rounded-2xl rounded-tl-sm text-sm text-gray-400">思考中...</div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <FilterTags filters={filters} onRemove={removeFilter} />

      <div className="bg-white border-t px-4 py-3">
        {imagePreview && (
          <div className="relative inline-block mb-2">
            <img src={imagePreview} alt="预览" className="h-16 rounded-lg border" />
            <button onClick={removeImage} className="absolute -top-2 -right-2 bg-gray-600 text-white rounded-full w-5 h-5 flex items-center justify-center">
              <X size={10} />
            </button>
          </div>
        )}
        <div className="flex gap-2 items-end">
          <label className="cursor-pointer text-gray-400 hover:text-orange-500 pb-2">
            <ImagePlus size={20} />
            <input type="file" accept="image/*" className="hidden" onChange={e => {
              const f = e.target.files?.[0]
              if (f) { setImageFile(f); setImagePreview(URL.createObjectURL(f)) }
            }} />
          </label>
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="描述你想要的商品，或拖拽图片到页面..."
            className="flex-1 resize-none border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 max-h-24"
            rows={1}
          />
          <button
            onClick={handleSend}
            disabled={loading || (!input.trim() && !imageFile)}
            className="bg-orange-500 text-white rounded-xl px-4 py-2 hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed pb-2"
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-1 text-center">Enter 发送 · Shift+Enter 换行 · 可拖拽图片</p>
      </div>
    </div>
  )
}

import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { mockFlashcards } from '../mock/data'

export default function Flashcards({ documentId }) {
  const cards = mockFlashcards[documentId] ?? []
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  if (cards.length === 0) {
    return (
      <div className="text-gray-400 text-sm text-center py-10">
        ยังไม่มี Flashcard สำหรับเอกสารนี้
      </div>
    )
  }

  const card = cards[index]
  const total = cards.length

  function prev() {
    setFlipped(false)
    setTimeout(() => setIndex((i) => (i - 1 + total) % total), flipped ? 150 : 0)
  }

  function next() {
    setFlipped(false)
    setTimeout(() => setIndex((i) => (i + 1) % total), flipped ? 150 : 0)
  }

  function handleFlip() {
    setFlipped((v) => !v)
  }

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      {/* Counter */}
      <p className="text-sm text-gray-500 font-medium">
        การ์ด {index + 1} / {total}
      </p>

      {/* Card */}
      <div
        className="w-full max-w-xl h-64 cursor-pointer select-none"
        style={{ perspective: '1000px' }}
        onClick={handleFlip}
      >
        <div className={`flashcard-inner ${flipped ? 'flipped' : ''}`}>
          {/* Front */}
          <div className="flashcard-face bg-white border border-gray-200 text-gray-900">
            <div className="flex flex-col items-center gap-3 text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#378ADD]">
                คำถาม
              </span>
              <p className="text-base font-medium leading-relaxed">{card.front}</p>
              <span className="text-xs text-gray-400 mt-2">คลิกเพื่อดูคำตอบ</span>
            </div>
          </div>

          {/* Back */}
          <div className="flashcard-face flashcard-back bg-[#378ADD] border border-[#378ADD] text-white">
            <div className="flex flex-col items-center gap-3 text-center">
              <span className="text-xs font-semibold uppercase tracking-widest text-blue-100">
                คำตอบ
              </span>
              <p className="text-base leading-relaxed whitespace-pre-wrap">{card.back}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-4">
        <button
          onClick={prev}
          className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium border border-gray-200 rounded-lg bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-colors"
        >
          <ChevronLeft size={16} />
          ก่อนหน้า
        </button>

        <button
          onClick={() => { setFlipped(false) }}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
          title="พลิกกลับหน้าหน้า"
        >
          <RotateCcw size={16} />
        </button>

        <button
          onClick={next}
          className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium border border-gray-200 rounded-lg bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-colors"
        >
          ถัดไป
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Progress dots */}
      <div className="flex gap-1.5">
        {cards.map((_, i) => (
          <button
            key={i}
            onClick={() => { setFlipped(false); setIndex(i) }}
            className={`w-2 h-2 rounded-full transition-colors ${
              i === index ? 'bg-[#378ADD]' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  )
}

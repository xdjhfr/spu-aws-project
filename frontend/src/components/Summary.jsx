import React, { useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { mockSummaries } from '../mock/data'

const alternateSummary = {
  summary:
    'เนื้อหาในเอกสารนี้ครอบคลุมแนวคิดสำคัญที่เป็นรากฐานของหัวข้อ ซึ่งสามารถนำไปประยุกต์ใช้ในการแก้ปัญหาจริงในสาขาที่เกี่ยวข้องได้อย่างมีประสิทธิภาพ การเข้าใจหลักการเหล่านี้อย่างลึกซึ้งจะช่วยให้สามารถวิเคราะห์และออกแบบโซลูชันที่เหมาะสมได้',
  keyPoints: [
    'แนวคิดพื้นฐานเป็นสิ่งสำคัญที่ต้องเข้าใจก่อนศึกษาในระดับที่ลึกขึ้น',
    'การฝึกปฏิบัติจริงช่วยเสริมความเข้าใจทฤษฎีได้อย่างมีประสิทธิภาพ',
    'การวิเคราะห์ Trade-off ระหว่างแต่ละแนวทางเป็นทักษะสำคัญในการตัดสินใจ',
  ],
}

export default function Summary({ documentId }) {
  const original = mockSummaries[documentId]
  const [data, setData] = useState(original || alternateSummary)
  const [loading, setLoading] = useState(false)
  const [useAlternate, setUseAlternate] = useState(false)

  async function handleRegenerate() {
    // [TODO: BACKEND] Replace with POST /summarize
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setData(useAlternate ? (original || alternateSummary) : alternateSummary)
    setUseAlternate((v) => !v)
    setLoading(false)
  }

  if (!data) {
    return (
      <div className="text-gray-400 text-sm py-10 text-center">
        ยังไม่มีสรุปสำหรับเอกสารนี้
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Summary text */}
      <section>
        <h2 className="text-base font-semibold text-gray-900 mb-3">สรุปเนื้อหา</h2>
        <hr className="border-gray-200 mb-3" />
        {loading ? (
          <div className="space-y-2 animate-pulse">
            {[...Array(3)].map((_, i) => (
              <div key={i} className={`h-4 bg-gray-200 rounded ${i === 2 ? 'w-3/4' : 'w-full'}`} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-700 leading-relaxed">{data.summary}</p>
        )}
      </section>

      {/* Key points */}
      <section>
        <h3 className="text-base font-semibold text-gray-900 mb-3">Key Points</h3>
        {loading ? (
          <div className="space-y-2 animate-pulse">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-4 bg-gray-200 rounded w-5/6" />
            ))}
          </div>
        ) : (
          <ul className="space-y-2">
            {data.keyPoints.map((point, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-700">
                <span className="text-[#378ADD] font-bold mt-0.5">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Regenerate */}
      <div className="flex justify-end pt-2">
        <button
          onClick={handleRegenerate}
          disabled={loading}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#378ADD] rounded-lg hover:bg-[#2d6fc0] disabled:opacity-60 transition-colors"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          {loading ? 'กำลังสร้างใหม่...' : 'Regenerate'}
        </button>
      </div>
    </div>
  )
}

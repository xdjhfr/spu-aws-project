import React from 'react'
import { ClipboardList } from 'lucide-react'

// [TODO: BACKEND] Implement full QuizView when /quiz endpoint is ready
export default function QuizView({ documentId }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
      <div className="p-4 rounded-full bg-gray-100">
        <ClipboardList size={32} className="text-gray-400" />
      </div>
      <h3 className="text-base font-semibold text-gray-700">Quiz — เร็วๆ นี้</h3>
      <p className="text-sm text-gray-400 max-w-xs">
        ฟีเจอร์ทดสอบความรู้กำลังอยู่ในระหว่างพัฒนา จะเปิดใช้งานหลังจาก backend พร้อม
      </p>
    </div>
  )
}

import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Layout from '../components/Layout'
import Summary from '../components/Summary'
import Chat from '../components/Chat'
import Flashcards from '../components/Flashcards'
import QuizView from '../components/QuizView'
import { mockDocuments } from '../mock/data'

const TABS = [
  { id: 'summary', label: 'สรุป' },
  { id: 'chat', label: 'Chat' },
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'quiz', label: 'Quiz' },
]

export default function DocumentView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('summary')

  const doc = mockDocuments.find((d) => d.documentId === id)

  if (!doc) {
    return (
      <Layout>
        <div className="max-w-3xl mx-auto px-6 py-20 text-center">
          <p className="text-gray-500 text-sm">ไม่พบเอกสาร</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="mt-4 text-sm text-[#378ADD] hover:underline"
          >
            กลับหน้าหลัก
          </button>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto px-6 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <h1 className="text-base font-semibold text-gray-900 truncate" title={doc.fileName}>
            {doc.fileName}
          </h1>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex gap-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors -mb-px
                  ${activeTab === tab.id
                    ? 'border-[#378ADD] text-[#378ADD]'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          {activeTab === 'summary' && <Summary documentId={id} />}
          {activeTab === 'chat' && <Chat documentId={id} />}
          {activeTab === 'flashcards' && <Flashcards documentId={id} />}
          {activeTab === 'quiz' && <QuizView documentId={id} />}
        </div>
      </div>
    </Layout>
  )
}

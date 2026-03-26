import React, { useState } from 'react'
import Layout from '../components/Layout'
import FileUpload from '../components/FileUpload'
import DocumentList from '../components/DocumentList'
import { mockDocuments } from '../mock/data'

let mockIdCounter = 100

function simulateUpload(file, onUpdate) {
  // Simulate: uploading → processing → ready
  const id = `doc-${++mockIdCounter}`
  const isImage = file.type.startsWith('image/')

  const newDoc = {
    documentId: id,
    fileName: file.name,
    fileType: isImage ? 'image' : 'pdf',
    status: 'uploading',
    createdAt: new Date().toISOString(),
    hasSummary: false,
  }

  onUpdate(newDoc)

  setTimeout(() => {
    onUpdate({ ...newDoc, status: 'processing' })
    setTimeout(() => {
      onUpdate({ ...newDoc, status: 'ready', hasSummary: true })
    }, 3000)
  }, 2000)
}

export default function Dashboard() {
  const [documents, setDocuments] = useState(mockDocuments)

  function handleUpload(file) {
    simulateUpload(file, (updatedDoc) => {
      setDocuments((prev) => {
        const exists = prev.find((d) => d.documentId === updatedDoc.documentId)
        if (!exists) return [updatedDoc, ...prev]
        return prev.map((d) => d.documentId === updatedDoc.documentId ? updatedDoc : d)
      })
    })
  }

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        {/* Upload */}
        <section>
          <FileUpload onUpload={handleUpload} />
        </section>

        {/* Document list */}
        <section>
          <h2 className="text-base font-semibold text-gray-900 mb-4">เอกสารของฉัน</h2>
          <DocumentList documents={documents} />
        </section>
      </div>
    </Layout>
  )
}

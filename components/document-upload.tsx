'use client'

import React from "react"

import { useState } from 'react'
import { Upload, FileText, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

interface DocumentUploadProps {
  onUpload: (text: string, fileName: string) => void
  isLoading?: boolean
}

export function DocumentUpload({ onUpload, isLoading }: DocumentUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files && files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFile = (file: File) => {
    setSelectedFile(file)
  }

  const processFile = async () => {
    if (!selectedFile) return

    const text = await selectedFile.text()
    onUpload(text, selectedFile.name)
    setSelectedFile(null)
  }

  return (
    <Card className="border-2 border-dashed p-8">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className="flex flex-col items-center gap-4"
      >
        {selectedFile ? (
          <>
            <FileText className="h-12 w-12 text-blue-500" />
            <div className="text-center">
              <p className="font-semibold">{selectedFile.name}</p>
              <p className="text-sm text-gray-500">
                {(selectedFile.size / 1024).toFixed(2)} KB
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => setSelectedFile(null)}
                variant="outline"
              >
                Clear
              </Button>
              <Button
                onClick={processFile}
                disabled={isLoading}
                className="gap-2"
              >
                {isLoading && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}
                Process Document
              </Button>
            </div>
          </>
        ) : (
          <>
            <Upload className="h-12 w-12 text-gray-400" />
            <div className="text-center">
              <p className="font-semibold">Drag and drop your FNOL document</p>
              <p className="text-sm text-gray-500">or click to select a file</p>
            </div>
            <input
              type="file"
              accept=".txt,.pdf"
              onChange={handleFileSelect}
              className="hidden"
              id="file-input"
            />
            <label htmlFor="file-input">
              <Button asChild>
                <span>Select File</span>
              </Button>
            </label>
          </>
        )}
      </div>
    </Card>
  )
}

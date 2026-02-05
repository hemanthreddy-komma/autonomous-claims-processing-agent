'use client'

import { useState, useEffect } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DocumentUpload } from '@/components/document-upload'
import { ClaimDetails } from '@/components/claim-details'
import { ClassificationResults } from '@/components/classification-results'
import { ClaimsHistory } from '@/components/claims-history'

interface ProcessedClaim {
  id: string
  fileName: string
  claimNumber?: string
  claimantName?: string
  classification?: string
  recommendedRoute?: string
  validationScore?: number
  timestamp: number
  extractedData?: any
  classificationData?: any
}

export default function Page() {
  const [isProcessing, setIsProcessing] = useState(false)
  const [processingStep, setProcessingStep] = useState('')
  const [currentClaim, setCurrentClaim] = useState<ProcessedClaim | null>(null)
  const [claims, setClaims] = useState<ProcessedClaim[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('processedClaims')
      return saved ? JSON.parse(saved) : []
    }
    return []
  })

  useEffect(() => {
    localStorage.setItem('processedClaims', JSON.stringify(claims))
  }, [claims])

  const handleDocumentUpload = async (text: string, fileName: string) => {
    setIsProcessing(true)
    setProcessingStep('Extracting claim information...')

    try {
      // Step 1: Extract claim data
      const extractResponse = await fetch('/api/extract-claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ documentText: text }),
      })

      if (!extractResponse.ok) {
        throw new Error('Failed to extract claim data')
      }

      const extractedData = await extractResponse.json()

      setProcessingStep('Classifying claim...')

      // Step 2: Classify and route claim
      const classifyResponse = await fetch('/api/classify-claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ extractedData }),
      })

      if (!classifyResponse.ok) {
        throw new Error('Failed to classify claim')
      }

      const classificationData = await classifyResponse.json()

      // Step 3: Create new claim record
      const newClaim: ProcessedClaim = {
        id: Date.now().toString(),
        fileName,
        claimNumber: extractedData.claimNumber,
        claimantName: extractedData.claimantName,
        classification: classificationData.classification,
        recommendedRoute: classificationData.recommendedRoute,
        validationScore: extractedData.validationScore,
        timestamp: Date.now(),
        extractedData,
        classificationData,
      }

      setClaims([newClaim, ...claims])
      setCurrentClaim(newClaim)
      setProcessingStep('')
      setIsProcessing(false)
    } catch (error) {
      console.error('[v0] Error processing claim:', error)
      setProcessingStep(
        `Error: ${error instanceof Error ? error.message : 'Unknown error'}`
      )
      setIsProcessing(false)
    }
  }

  const handleDeleteClaim = (id: string) => {
    setClaims(claims.filter((c) => c.id !== id))
    if (currentClaim?.id === id) {
      setCurrentClaim(null)
    }
  }

  const handleViewClaim = (claim: ProcessedClaim) => {
    setCurrentClaim(claim)
  }

  const handleClearCurrent = () => {
    setCurrentClaim(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Insurance Claims Processor
              </h1>
              <p className="text-gray-600 mt-1">
                AI-powered autonomous FNOL document processing
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Total Claims Processed</p>
              <p className="text-3xl font-bold text-blue-600">{claims.length}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="upload" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="upload">Upload & Process</TabsTrigger>
            <TabsTrigger value="details">
              Claim Details
              {currentClaim && <span className="ml-2 text-xs bg-blue-600 text-white rounded-full px-2 py-0.5">Active</span>}
            </TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          {/* Upload Tab */}
          <TabsContent value="upload" className="space-y-6">
            <Card className="p-8 bg-white">
              <h2 className="text-2xl font-bold mb-2">Upload FNOL Document</h2>
              <p className="text-gray-600 mb-6">
                Submit a First Notice of Loss document for automated processing. The system will extract claim information, validate data completeness, and recommend routing.
              </p>
              <DocumentUpload
                onUpload={handleDocumentUpload}
                isLoading={isProcessing}
              />

              {processingStep && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center gap-3">
                    <Loader2 className="h-5 w-5 text-blue-600 animate-spin" />
                    <span className="text-blue-900 font-medium">{processingStep}</span>
                  </div>
                </div>
              )}
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6">
                <p className="text-sm text-gray-600 mb-1">Auto-Approved</p>
                <p className="text-3xl font-bold text-green-600">
                  {claims.filter((c) => c.recommendedRoute === 'Auto-Approve').length}
                </p>
              </Card>
              <Card className="p-6">
                <p className="text-sm text-gray-600 mb-1">Manual Review</p>
                <p className="text-3xl font-bold text-blue-600">
                  {claims.filter((c) => c.recommendedRoute === 'Manual-Review').length}
                </p>
              </Card>
              <Card className="p-6">
                <p className="text-sm text-gray-600 mb-1">Escalated/Investigation</p>
                <p className="text-3xl font-bold text-red-600">
                  {claims.filter(
                    (c) =>
                      c.recommendedRoute === 'Escalate' ||
                      c.recommendedRoute === 'Investigation'
                  ).length}
                </p>
              </Card>
            </div>
          </TabsContent>

          {/* Details Tab */}
          <TabsContent value="details" className="space-y-6">
            {currentClaim ? (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Current Claim Details</h2>
                  <Button
                    variant="outline"
                    onClick={handleClearCurrent}
                  >
                    Clear
                  </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <ClaimDetails data={currentClaim.extractedData} />
                  </div>
                  <div>
                    <ClassificationResults
                      data={currentClaim.classificationData}
                    />
                  </div>
                </div>
              </>
            ) : (
              <Card className="p-12 text-center">
                <p className="text-gray-500">
                  No claim selected. Upload a document or select from history to view details.
                </p>
              </Card>
            )}
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="space-y-6">
            <h2 className="text-2xl font-bold">Processed Claims</h2>
            <ClaimsHistory
              claims={claims}
              onViewClaim={handleViewClaim}
              onDeleteClaim={handleDeleteClaim}
            />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600">
          <p>
            Insurance Claims Processor • Powered by AI-Driven FNOL Automation
          </p>
        </div>
      </footer>
    </div>
  )
}

'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AlertTriangle, TrendingUp, Clock, FileText } from 'lucide-react'

interface ClassificationResultsProps {
  data: {
    classification?: string
    confidenceScore?: number
    riskFactors?: string[]
    recommendedRoute?: string
    routingReason?: string
    estimatedProcessingDays?: number
    notes?: string
  }
}

export function ClassificationResults({ data }: ClassificationResultsProps) {
  const getConfidenceColor = (score?: number) => {
    if (!score) return 'text-gray-500'
    if (score >= 85) return 'text-green-600'
    if (score >= 70) return 'text-blue-600'
    if (score >= 50) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getRouteColor = (route?: string) => {
    if (route === 'Auto-Approve') return 'bg-green-100 text-green-800 border-green-200'
    if (route === 'Manual-Review') return 'bg-blue-100 text-blue-800 border-blue-200'
    if (route === 'Escalate') return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    if (route === 'Investigation') return 'bg-red-100 text-red-800 border-red-200'
    return 'bg-gray-100 text-gray-800 border-gray-200'
  }

  return (
    <div className="space-y-6">
      {/* Confidence Score */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg mb-2">Confidence Score</h3>
            <p className="text-sm text-gray-600">
              How confident the system is in its classification
            </p>
          </div>
          <div className="text-right">
            <div className={`text-4xl font-bold ${getConfidenceColor(data.confidenceScore)}`}>
              {data.confidenceScore || 0}%
            </div>
            <TrendingUp className="h-5 w-5 text-gray-400 mt-2 ml-auto" />
          </div>
        </div>
        <div className="mt-4 bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${data.confidenceScore || 0}%` }}
          />
        </div>
      </Card>

      {/* Routing Decision */}
      <Card className={`p-6 border-2 ${getRouteColor(data.recommendedRoute)}`}>
        <h3 className="font-semibold text-lg mb-2">Routing Decision</h3>
        <div className="text-2xl font-bold mb-4">
          {data.recommendedRoute || 'Pending'}
        </div>
        <p className="text-sm leading-relaxed">
          {data.routingReason || 'No routing reason available'}
        </p>
      </Card>

      {/* Processing Timeline */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Clock className="h-5 w-5 text-blue-600" />
          <h3 className="font-semibold text-lg">Estimated Processing Time</h3>
        </div>
        <p className="text-3xl font-bold text-blue-600">
          {data.estimatedProcessingDays || 0} days
        </p>
        <p className="text-sm text-gray-600 mt-2">
          Expected time to process this claim
        </p>
      </Card>

      {/* Risk Factors */}
      {data.riskFactors && data.riskFactors.length > 0 && (
        <Card className="p-6 border-red-200 bg-red-50">
          <div className="flex gap-3 mb-4">
            <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0" />
            <h3 className="font-semibold text-lg text-red-900">Risk Factors Identified</h3>
          </div>
          <div className="space-y-2">
            {data.riskFactors.map((factor, index) => (
              <div
                key={index}
                className="flex items-start gap-2 text-sm text-red-800"
              >
                <span className="text-red-600 mt-0.5">•</span>
                <span>{factor}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Adjuster Notes */}
      {data.notes && (
        <Card className="p-6 border-blue-200 bg-blue-50">
          <div className="flex gap-3 mb-3">
            <FileText className="h-5 w-5 text-blue-600 flex-shrink-0" />
            <h3 className="font-semibold text-lg text-blue-900">Adjuster Notes</h3>
          </div>
          <p className="text-sm text-blue-900 leading-relaxed">
            {data.notes}
          </p>
        </Card>
      )}
    </div>
  )
}

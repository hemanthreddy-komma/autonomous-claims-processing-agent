'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Trash2, Eye } from 'lucide-react'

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

interface ClaimsHistoryProps {
  claims: ProcessedClaim[]
  onViewClaim: (claim: ProcessedClaim) => void
  onDeleteClaim: (id: string) => void
}

export function ClaimsHistory({ claims, onViewClaim, onDeleteClaim }: ClaimsHistoryProps) {
  if (claims.length === 0) {
    return (
      <Card className="p-12 text-center">
        <p className="text-gray-500">No claims processed yet. Upload a document to get started.</p>
      </Card>
    )
  }

  const getClassificationColor = (classification?: string) => {
    if (classification === 'Simple') return 'bg-green-100 text-green-800'
    if (classification === 'Complex') return 'bg-blue-100 text-blue-800'
    if (classification === 'High-Value') return 'bg-purple-100 text-purple-800'
    if (classification === 'Fraud-Risk') return 'bg-red-100 text-red-800'
    return 'bg-gray-100 text-gray-800'
  }

  const getRouteColor = (route?: string) => {
    if (route === 'Auto-Approve') return 'bg-green-50 text-green-700 border-green-200'
    if (route === 'Manual-Review') return 'bg-blue-50 text-blue-700 border-blue-200'
    if (route === 'Escalate') return 'bg-yellow-50 text-yellow-700 border-yellow-200'
    if (route === 'Investigation') return 'bg-red-50 text-red-700 border-red-200'
    return 'bg-gray-50 text-gray-700 border-gray-200'
  }

  return (
    <Card className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Claim Details
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Classification
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Routing
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Validation
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {claims.map((claim) => (
              <tr
                key={claim.id}
                className="border-b hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium text-gray-900">
                      {claim.claimNumber || 'N/A'}
                    </p>
                    <p className="text-sm text-gray-600">
                      {claim.claimantName || 'Unknown'}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(claim.timestamp).toLocaleString()}
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-block px-2 py-1 rounded text-sm font-medium ${getClassificationColor(claim.classification)}`}
                  >
                    {claim.classification || 'Pending'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-block px-2 py-1 rounded text-sm font-medium border ${getRouteColor(claim.recommendedRoute)}`}
                  >
                    {claim.recommendedRoute || 'Pending'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-12 bg-gray-200 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all ${
                          (claim.validationScore || 0) >= 80
                            ? 'bg-green-600'
                            : (claim.validationScore || 0) >= 60
                              ? 'bg-yellow-600'
                              : 'bg-red-600'
                        }`}
                        style={{
                          width: `${claim.validationScore || 0}%`,
                        }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-700 min-w-fit">
                      {claim.validationScore || 0}%
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onViewClaim(claim)}
                      className="gap-1"
                    >
                      <Eye className="h-4 w-4" />
                      View
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onDeleteClaim(claim.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

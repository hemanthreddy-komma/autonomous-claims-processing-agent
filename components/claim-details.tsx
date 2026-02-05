'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react'

interface ClaimDetailsProps {
  data: {
    claimNumber?: string | null
    policyNumber?: string | null
    claimantName?: string | null
    claimantEmail?: string | null
    claimantPhone?: string | null
    dateOfLoss?: string | null
    lossType?: string | null
    lossDescription?: string | null
    estimatedDamage?: string | null
    propertyAddress?: string | null
    vehicleInfo?: string | null
    validationScore?: number
    missingFields?: string[]
    claimClassification?: string
    recommendedRoute?: string
  }
}

export function ClaimDetails({ data }: ClaimDetailsProps) {
  const getValidationColor = (score?: number) => {
    if (!score) return 'text-gray-500'
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getClassificationBadgeVariant = (classification?: string): 'default' | 'secondary' | 'destructive' | 'outline' => {
    if (classification === 'Simple') return 'default'
    if (classification === 'Complex') return 'secondary'
    if (classification === 'High-Value') return 'destructive'
    return 'outline'
  }

  const getRoutingColor = (route?: string) => {
    if (route === 'Auto-Approve') return 'bg-green-100 text-green-800'
    if (route === 'Manual-Review') return 'bg-blue-100 text-blue-800'
    if (route === 'Escalate') return 'bg-yellow-100 text-yellow-800'
    if (route === 'Investigation') return 'bg-red-100 text-red-800'
    return 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-6">
      {/* Header with validation score */}
      <Card className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Claim Details</h2>
            <p className="text-sm text-gray-500">
              Claim #{data.claimNumber || 'Not assigned'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600 mb-1">Data Completeness</p>
            <p className={`text-3xl font-bold ${getValidationColor(data.validationScore)}`}>
              {data.validationScore || 0}%
            </p>
          </div>
        </div>
      </Card>

      {/* Claimant Information */}
      <Card className="p-6">
        <h3 className="font-semibold text-lg mb-4">Claimant Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Name</p>
            <p className="font-medium">{data.claimantName || 'Not provided'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Policy Number</p>
            <p className="font-medium">{data.policyNumber || 'Not provided'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Email</p>
            <p className="font-medium text-blue-600">{data.claimantEmail || 'Not provided'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Phone</p>
            <p className="font-medium">{data.claimantPhone || 'Not provided'}</p>
          </div>
        </div>
      </Card>

      {/* Loss Information */}
      <Card className="p-6">
        <h3 className="font-semibold text-lg mb-4">Loss Information</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Date of Loss</p>
              <p className="font-medium">{data.dateOfLoss || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Type of Loss</p>
              <p className="font-medium">{data.lossType || 'Not provided'}</p>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600">Description</p>
            <p className="font-medium leading-relaxed">
              {data.lossDescription || 'Not provided'}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Estimated Damage</p>
              <p className="font-medium text-red-600">{data.estimatedDamage || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Property Address</p>
              <p className="font-medium">{data.propertyAddress || 'Not provided'}</p>
            </div>
          </div>
          {data.vehicleInfo && (
            <div>
              <p className="text-sm text-gray-600">Vehicle Information</p>
              <p className="font-medium">{data.vehicleInfo}</p>
            </div>
          )}
        </div>
      </Card>

      {/* Classification & Routing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="font-semibold text-lg mb-4">Classification</h3>
          <Badge variant={getClassificationBadgeVariant(data.claimClassification)}>
            {data.claimClassification || 'Pending'}
          </Badge>
        </Card>
        <Card className="p-6">
          <h3 className="font-semibold text-lg mb-4">Recommended Route</h3>
          <div className={`inline-block px-3 py-1 rounded-md text-sm font-medium ${getRoutingColor(data.recommendedRoute)}`}>
            {data.recommendedRoute || 'Pending'}
          </div>
        </Card>
      </div>

      {/* Missing Fields Alert */}
      {data.missingFields && data.missingFields.length > 0 && (
        <Card className="p-6 border-yellow-200 bg-yellow-50">
          <div className="flex gap-3">
            <AlertTriangle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-yellow-900 mb-2">Missing Required Fields</h3>
              <ul className="text-sm text-yellow-800 space-y-1">
                {data.missingFields.map((field) => (
                  <li key={field}>• {field}</li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}

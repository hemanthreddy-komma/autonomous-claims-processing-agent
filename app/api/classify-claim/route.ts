import { generateText, Output } from 'ai'
import { z } from 'zod'

const ClassificationSchema = z.object({
  classification: z.enum(['Simple', 'Complex', 'High-Value', 'Fraud-Risk']).describe('Claim complexity classification'),
  confidenceScore: z.number().min(0).max(100).describe('Confidence in classification (0-100)'),
  riskFactors: z.array(z.string()).describe('Identified risk factors'),
  recommendedRoute: z.enum(['Auto-Approve', 'Manual-Review', 'Escalate', 'Investigation']).describe('Recommended routing decision'),
  routingReason: z.string().describe('Explanation for the routing recommendation'),
  estimatedProcessingDays: z.number().describe('Estimated days for claim processing'),
  notes: z.string().describe('Additional notes for claims adjuster'),
})

export async function POST(request: Request) {
  try {
    const { extractedData } = await request.json()

    if (!extractedData) {
      return Response.json(
        { error: 'No extracted data provided' },
        { status: 400 }
      )
    }

    const result = await generateText({
      model: 'openai/gpt-4o',
      system: `You are an expert insurance claims classifier and router. Based on the extracted claim data, determine:
1. The complexity level of the claim
2. Confidence score in your assessment
3. Risk factors that need attention
4. The optimal routing decision (Auto-Approve, Manual-Review, Escalate, or Investigation)
5. Estimated processing timeline
6. Additional notes for the claims adjuster

Consider factors like:
- Completeness of data
- Claim amount
- Type of loss
- Presence of injuries
- Third party involvement
- Police involvement
- Patterns that might indicate fraud risk`,
      prompt: `Classify and route this claim based on the extracted data:\n\n${JSON.stringify(extractedData, null, 2)}`,
      output: Output.object({
        schema: ClassificationSchema,
      }),
    })

    return Response.json(result.object)
  } catch (error) {
    console.error('[v0] Error classifying claim:', error)
    return Response.json(
      { error: 'Failed to classify claim' },
      { status: 500 }
    )
  }
}

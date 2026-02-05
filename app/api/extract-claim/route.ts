import { generateText, Output } from 'ai'
import { z } from 'zod'

// Define the claim extraction schema
const ClaimExtractionSchema = z.object({
  claimNumber: z.string().nullable().describe('Claim number or reference ID'),
  policyNumber: z.string().nullable().describe('Policy number'),
  claimantName: z.string().nullable().describe('Full name of the claimant'),
  claimantPhone: z.string().nullable().describe('Phone number'),
  claimantEmail: z.string().nullable().describe('Email address'),
  dateOfLoss: z.string().nullable().describe('Date when the loss occurred'),
  lossType: z.string().nullable().describe('Type of loss (e.g., Collision, Theft, Fire)'),
  lossDescription: z.string().nullable().describe('Detailed description of what happened'),
  estimatedDamage: z.string().nullable().describe('Estimated damage amount'),
  injuryDetails: z.string().nullable().describe('Details of any injuries, if applicable'),
  witnessInfo: z.string().nullable().describe('Information about witnesses'),
  thirdPartyInfo: z.string().nullable().describe('Information about third party involved'),
  propertyAddress: z.string().nullable().describe('Address of the damaged property'),
  vehicleInfo: z.string().nullable().describe('Vehicle information (make, model, year, VIN)'),
  reportedToPolice: z.string().nullable().describe('Whether loss was reported to police'),
  validationScore: z.number().describe('Data validation score from 0 to 100'),
  missingFields: z.array(z.string()).describe('List of critical missing fields'),
  claimClassification: z.enum(['Simple', 'Complex', 'High-Value', 'Fraud-Risk']).describe('Claim classification'),
  recommendedRoute: z.enum(['Auto-Approve', 'Manual-Review', 'Escalate', 'Investigation']).describe('Recommended routing'),
})

export async function POST(request: Request) {
  try {
    const { documentText } = await request.json()

    if (!documentText) {
      return Response.json(
        { error: 'No document text provided' },
        { status: 400 }
      )
    }

    const result = await generateText({
      model: 'openai/gpt-4o',
      system: `You are an expert insurance claims processor. Extract and validate claim information from the provided FNOL (First Notice of Loss) document. 
      
Be thorough in extracting all available information. For fields not found in the document, use null. 
Calculate a validation score based on the completeness and consistency of the data (0-100).
Identify any missing critical fields that are needed for processing.
Classify the claim based on complexity and risk factors.
Recommend an appropriate routing decision based on claim characteristics.`,
      prompt: `Extract claim information from this document:\n\n${documentText}`,
      output: Output.object({
        schema: ClaimExtractionSchema,
      }),
    })

    return Response.json(result.object)
  } catch (error) {
    console.error('[v0] Error extracting claim:', error)
    return Response.json(
      { error: 'Failed to extract claim information' },
      { status: 500 }
    )
  }
}

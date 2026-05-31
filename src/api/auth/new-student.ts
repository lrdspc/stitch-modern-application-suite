import type { AssessmentInput } from '@/features/assessment/types'

export async function createNewStudent(input: AssessmentInput) {
  await new Promise((resolve) => setTimeout(resolve, 500))
  return {
    studentId: crypto.randomUUID(),
    email: input.email,
    fullName: input.fullName,
    invitationSent: true,
  }
}

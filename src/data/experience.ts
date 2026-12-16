export type ExperienceType = 'hackathon' | 'project' | 'internship' | 'open source' | 'milestone'
export const experience = [
  { date: '8th October 2026', type: 'hackathon', title: 'OpsAgent hackathon', detail: 'Worked on an operations assistant prototype using synthetic business data.' },
] satisfies { date: string; type: ExperienceType; title: string; detail: string }[]

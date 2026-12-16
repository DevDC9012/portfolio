
export type SkillLevel = 'daily' | 'used' | 'familiar' | '[todo]'

export const skillGroups = [
  {
    name: 'languages',
    items: [
      { name: 'Python', level: 'daily' },
      { name: 'Java', level: 'used' },
      { name: 'C', level: 'familiar' },
      { name: 'TypeScript', level: 'used' },
    ],
  },
  {
    name: 'frameworks',
    items: [
      { name: 'FastAPI', level: 'familiar' },
      { name: 'React.js', level: 'familiar' },
    ],
  },
  {
    name: 'web technologies',
    items: [
      { name: 'HTML', level: 'daily' },
      { name: 'CSS', level: 'daily' },
    ],
  },
  {
    name: 'tools',
    items: [
      { name: 'Git', level: 'familiar' },
      { name: 'GitHub', level: 'daily' },
      { name: 'Postman', level: 'familiar' },
    ],
  },
] satisfies { name: string; items: { name: string; level: SkillLevel }[] }[]


export type SkillType = 'front-end' | 'back-end'

export type Skill = {
    label: string,
    type: SkillType,
    value: number // specificato in centesimi, es: 55/100
}

export type Gender = 'm' | 'f' | 'unknown'

export type Developer = {
    id: number,
    imageUrl: string
    firstname: string,
    lastname: string,
    birthDate: string, // Formato 'YYYY-MM-DD'
    gender: Gender,
    skills: Skill[]
}
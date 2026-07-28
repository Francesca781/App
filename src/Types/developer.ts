export type Skill = {
    discipline: 'HTML/CSS' | 'JavaScript' | 'React' | 'Node.js' | 'Algorithms',
    score: number // specificato in centesimi, es: 55/100
}

export type Developer = {
    id: number,
    fullname: string,
    avatarURL: string,
    gender: 'm' | 'f',
    birthDate: string, // es: "11/05/1995"
    frontEndScore: number,
    backEndScore: number,
    skills: Skill[]
}
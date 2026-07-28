import type { Skill, Developer } from "../Types/developer";

export const developers: Developer[] = [
    {
        id: 1,
        fullname: 'Luca Ferrari',
        avatarURL: 'https://i.pravatar.cc/150?img=3',
        gender: 'm',
        birthDate: '18/04/1992',
        frontEndScore: 88.3,
        backEndScore: 70.0,
        skills: [
            {discipline: 'HTML/CSS', score: 88/100},
            {discipline: 'JavaScript', score: 91/100},
            {discipline: 'React', score: 86/100},
            {discipline: 'Node.js', score: 71/100},
            {discipline: 'Algorithms', score: 68/100}
        ]
    },

    {
        id: 2,
        fullname: 'Anna Bianchi',
        avatarURL: 'https://i.pravatar.cc/150?img=5',
        gender: 'f',
        birthDate: '07/09/1995',
        frontEndScore: 93.0,
        backEndScore: 72.5,
        skills: [
            {discipline: 'HTML/CSS', score: 96/100},
            {discipline: 'JavaScript', score: 89/100},
            {discipline: 'React', score: 94/100},
            {discipline: 'Node.js', score: 70/100},
            {discipline: 'Algorithms', score: 75/100}
        ]
    },

    {
        id: 3,
        fullname: 'Marco Romano',
        avatarURL: 'https://i.pravatar.cc/150?img=7',
        gender: 'm',
        birthDate: '23/03/1990',
        frontEndScore: 91.0,
        backEndScore: 78.5,
        skills: [
            {discipline: 'HTML/CSS', score: 93/100},
            {discipline: 'JavaScript', score: 89/100},
            {discipline: 'React', score: 91/100},
            {discipline: 'Node.js', score: 80/100},
            {discipline: 'Algorithms', score: 77/100}
        ]
    },

    {
        id: 4,
        fullname: 'Sara Conti',
        avatarURL: 'https://i.pravatar.cc/150?img=9',
        gender: 'f',
        birthDate: '01/01/2000',
        frontEndScore: 85.0,
        backEndScore: 69.5,
        skills: [
            {discipline: 'HTML/CSS', score: 88/100},
            {discipline: 'JavaScript', score: 82/100},
            {discipline: 'React', score: 85/100},
            {discipline: 'Node.js', score: 72/100},
            {discipline: 'Algorithms', score: 67/100}
        ]
    },

    {
        id: 5,
        fullname: 'Davide Greco',
        avatarURL: 'https://i.pravatar.cc/150?img=11',
        gender: 'm',
        birthDate: '19/02/1993',
        frontEndScore: 96.0,
        backEndScore: 88.5,
        skills: [
            {discipline: 'HTML/CSS', score: 97/100},
            {discipline: 'JavaScript', score: 95/100},
            {discipline: 'React', score: 96/100},
            {discipline: 'Node.js', score: 90/100},
            {discipline: 'Algorithms', score: 87/100}
        ]
    },

    {
        id: 6,
        fullname: 'Elena Marini',
        avatarURL: 'https://i.pravatar.cc/150?img=16',
        gender: 'f',
        birthDate: '27/08/2004',
        frontEndScore: 74.0,
        backEndScore: 61.5,
        skills: [
            {discipline: 'HTML/CSS', score: 76/100},
            {discipline: 'JavaScript', score: 71/100},
            {discipline: 'React', score: 75/100},
            {discipline: 'Node.js', score: 63/100},
            {discipline: 'Algorithms', score: 60/100}
        ]
    }
]
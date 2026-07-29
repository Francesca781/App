import type { Developer } from "../Types/developer";

export const developers: Developer[] = [
    {
        id: 1,
        imageUrl: 'https://i.pravatar.cc/150?img=3',
        firstname: 'Luca',
        lastname: 'Ferrari',
        birthDate: '1992-04-18',
        gender: 'm',
        skills: [
            {label: 'HTML/CSS', type: 'front-end', value: 90},
            {label: 'JavaScript', type: 'front-end', value: 95},
            {label: 'Database', type: 'back-end', value: 85},
            {label: 'Node.js', type: 'back-end', value: 60},
        ]
    },

    {
        id: 2,
        imageUrl: 'https://i.pravatar.cc/150?img=5',
        firstname: 'Franca',
        lastname: 'Bianchi',
        birthDate: '1996-09-07',
        gender: 'f',
        skills: [
            {label: 'JavaScript', type: 'front-end', value: 80},
            {label: 'HTML/CSS', type: 'front-end', value: 70},
            {label: 'PHP', type: 'back-end', value: 95},
            {label: 'Database', type: 'back-end', value: 85}
        ]
    },

    {
        id: 3,
        imageUrl: 'https://i.pravatar.cc/150?img=7',
        firstname: 'Marco',
        lastname: 'Romano',
        birthDate: '1990-03-23',
        gender: 'unknown',
        skills: [
            {label: 'TypeScript', type: 'front-end', value: 88},
            {label: 'React', type: 'front-end', value: 92},
            {label: 'Java', type: 'back-end', value: 75},
            {label: 'Database', type: 'back-end', value: 85}
        ]
    },

    {
        id: 4,
        imageUrl: 'https://i.pravatar.cc/150?img=9',
        firstname: 'Sara',
        lastname: 'Conti',
        birthDate: '2000-01-01',
        gender: 'f',
        skills: [
            {label: 'React', type: 'front-end', value: 72},
            {label: 'TypeScript', type: 'front-end', value: 95},
            {label: 'Java', type: 'back-end', value: 98},
            {label: 'Algorithms', type: 'back-end', value: 85}
        ]
    },

    {
        id: 5,
        imageUrl: 'https://i.pravatar.cc/150?img=11',
        firstname: 'Davide',
        lastname: 'Greco',
        birthDate: '1993-02-19',
        gender: 'm',
        skills: [
            {label: 'HTML/CSS', type: 'front-end', value: 100},
            {label: 'JavaScript', type: 'front-end', value: 85},
            {label: 'PHP', type: 'back-end', value: 60},
            {label: 'Algorithms', type: 'back-end', value: 65}
        ]
    },

    {
        id: 6,
        imageUrl: 'https://i.pravatar.cc/150?img=16',
        firstname: 'Elena',
        lastname: 'Marini',
        birthDate: '2004-08-27',
        gender: 'f',
        skills: [
            {label: 'TypeScript', type: 'front-end', value: 80},
            {label: 'HTML/CSS', type: 'front-end', value: 80},
            {label: 'Node.js', type: 'back-end', value: 90},
            {label: 'Algorithms', type: 'back-end', value: 80},
            
        ]
    }
]
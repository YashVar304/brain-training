 export const generateHistoricalData = () => {
    const dates = [
        "2024-12-10", "2024-12-01", "2024-11-20", 
        "2024-11-10", "2024-11-01", "2024-10-20"
    ];

    return dates.map(date => ({
        sessionId: Math.floor(Math.random() * 1000),
        date: date,
        typeKey: "NORMAL",
        type: "TRAINING",
        cognitiveAge: {
            age: 33,
            precision: "EXACT"
        },
        score: Math.floor(Math.random() * (400 - 250) + 250),
        skills: [
            { key: "AUDITORY_PERCEPTION", value: Math.floor(Math.random() * (600 - 300) + 300) },
            { key: "AUDITORY_SHORT_TERM_MEMORY", value: Math.floor(Math.random() * (500 - 200) + 200) },
            { key: "CONTEXTUALIZED_MEMORY", value: Math.floor(Math.random() * (500 - 300) + 300) },
            { key: "DIVIDED_ATTENTION", value: Math.floor(Math.random() * (600 - 300) + 300) },
            { key: "ESTIMATION", value: Math.floor(Math.random() * (500 - 300) + 300) },
            { key: "EYE_HAND_COORDINATION", value: Math.floor(Math.random() * (700 - 400) + 400) },
            { key: "FOCUS_ATTENTION", value: Math.floor(Math.random() * (400 - 100) + 100) },
            { key: "VISUAL_PERCEPTION", value: Math.floor(Math.random() * (600 - 300) + 300) },
            { key: "VISUAL_SHORT_TERM_MEMORY", value: Math.floor(Math.random() * (500 - 200) + 200) },
            { key: "WORKING_MEMORY", value: Math.floor(Math.random() * (500 - 300) + 300) },
            { key: "EXECUTIVE_FUNCTIONS", value: Math.floor(Math.random() * (600 - 300) + 300) },
            { key: "PROCESSING_SPEED", value: Math.floor(Math.random() * (700 - 400) + 400) },
            { key: "REACTION_TIME", value: Math.floor(Math.random() * (500 - 300) + 300) },
            { key: "EXECUTIVE_CONTROL", value: Math.floor(Math.random() * (400 - 100) + 100) },
            
        ],
        categories: [
            { key: "REASONING", value: Math.floor(Math.random() * (400 - 200) + 200) },
            { key: "MEMORY", value: Math.floor(Math.random() * (400 - 200) + 200) },
            { key: "ATTENTION", value: Math.floor(Math.random() * (500 - 250) + 250) },
            { key: "MOTOR", value: Math.floor(Math.random() * (600 - 300) + 300) },
            { key: "PERCEPTION", value: Math.floor(Math.random() * (500 - 250) + 250) }
        ]
    }));
}; 
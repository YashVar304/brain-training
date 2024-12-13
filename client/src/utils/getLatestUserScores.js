export async function getHistoryTrainingResults() {
    try {
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/auth/all-scores`, {
            method: 'GET'
        });
        const data = await response.json();
        return data.allHistoricalScores.historicalScoreAndSkills.reverse();
    } catch (error) {
        console.error(error);
    }
}

export async function getHistoryGamesResults() {
    try {
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/auth/scores-games`, {
            method: 'GET'
        });
        const data = await response.json();
        return data.scores.historicalPlayedGames.reverse();
    } catch (error) {
        console.error('Error fetching games results:', error);
    }
}

export async function getAssessmentScores(sessionId) {
    try {
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/auth/assessment-scores-and-url`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ session_id: sessionId })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Assessment scores response:', data);
        return data;
    } catch (error) {
        console.error('Error fetching assessment scores:', error);
        throw error; 
    }
}


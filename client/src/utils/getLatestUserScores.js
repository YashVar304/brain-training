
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

export async function getAssessmentScores() {
    try {
        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/auth/assessment-scores-and-url`, {
            method: 'GET'
        });
        const data = await response.json();
        console.log(data);
        return data;
    } catch (error) {
        console.error('Error fetching games results:', error);
    }
}


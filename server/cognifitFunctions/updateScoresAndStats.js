const mongoose = require('mongoose');
const Cognifit = require('./Models/CognifitModel');

export async function updateScoresAndStats(userId, cognifitId, isAccessed, total_trainining_time, cognifit_score, user_token, user_email) {
    const cognifit = await Cognifit.findOneAndUpdate({ userId, cognifitId }, { isAccessed, total_trainining_time, cognifit_score, user_token, user_email }, { new: true });
    return cognifit;
}

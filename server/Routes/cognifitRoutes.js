const express = require('express');
const cognifitRouter=express.Router();
const {scoreGames,userAllScore,authenticate,dailyAction,syncUsers,searchUser,assessmentScoreUrl}=require('../Controllers/cognifitController')
const authCheckMiddleware=require('../middleware/authCheckMiddleware');

cognifitRouter.use(authCheckMiddleware);

cognifitRouter.get('/scores-games',scoreGames);
cognifitRouter.post('/all-scores',userAllScore);
cognifitRouter.get('/authenticate',authenticate);
cognifitRouter.post('/daily-action',dailyAction);
cognifitRouter.get('/sync-users',syncUsers);
cognifitRouter.get('/search',searchUser);
cognifitRouter.post('/assessment-scores-and-url',assessmentScoreUrl);

module.exports=cognifitRouter;
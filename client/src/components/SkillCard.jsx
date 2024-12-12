import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { categoryDescriptions } from '../utils/cognitiveRemarks';
export const SkillScoreCard = ({ skill, score, remarks }) => {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {skill.replace(/_/g, ' ')}
        </Typography>
        <Typography variant="h4" color={remarks.color}>
          {score}
        </Typography>
        <Typography variant="subtitle1" color={remarks.color}>
          {remarks.text}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {remarks.description}
        </Typography>
      </CardContent>
    </Card>
  );
};


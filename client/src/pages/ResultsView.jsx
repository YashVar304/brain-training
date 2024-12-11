import { useEffect, useState } from 'react';
import axios from 'axios';
import { 
    Box, Container, Grid, Paper, Typography, 
    Tab, Tabs, Card, CardContent, LinearProgress,
    Select, MenuItem, FormControl, InputLabel
} from '@mui/material';
import { Line, Radar, Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    RadialLinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import { generateHistoricalData } from '../utils/mockData';

ChartJS.register(
    CategoryScale, LinearScale, PointElement, LineElement,
    RadialLinearScale, BarElement, Title, Tooltip, Legend
);

export const ResultsView = () => {
    const [historicalData] = useState(generateHistoricalData());
    const [selectedTab, setSelectedTab] = useState(0);
    const [selectedSkill, setSelectedSkill] = useState('AUDITORY_PERCEPTION');
    const [selectedTimeframe, setSelectedTimeframe] = useState('all');

    // Calculate improvements
    const calculateImprovement = (data, key, type = 'categories') => {
        const latest = data[0][type].find(item => item.key === key)?.value || 0;
        const oldest = data[data.length - 1][type].find(item => item.key === key)?.value || 0;
        return ((latest - oldest) / oldest * 100).toFixed(1);
    };
    const getRemarks = (value, type) => {
        const baseScore = 800;
        const percentage = (value / baseScore) * 100;
        
        if (percentage >= 80) return { text: 'Excellent Performance', color: 'success.main' };
        if (percentage >= 60) return { text: 'Good Progress', color: 'info.main' };
        if (percentage >= 40) return { text: 'Room for Improvement', color: 'warning.main' };
        return { text: 'Needs Focus', color: 'error.main' };
    };

    // Chart configurations
       const lineChartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Progress Timeline',
                font: { size: 16 }
            },
            subtitle: {
                display: true,
                text: 'Track your cognitive improvement over time',
                padding: { bottom: 10 }
            }
        }
    };
        const radarChartOptions = {
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Skills Distribution',
                font: { size: 16 }
            },
            subtitle: {
                display: true,
                text: 'Current proficiency across different cognitive skills',
                padding: { bottom: 10 }
            }
        }
    };
    const categoryProgressData = {
        labels: historicalData.map(data => data.date),
        datasets: historicalData[0].categories.map((category, index) => ({
            label: category.key,
            data: historicalData.map(data => 
                data.categories.find(cat => cat.key === category.key).value
            ),
            borderColor: `hsl(${index * 45}, 70%, 50%)`,
            tension: 0.3
        }))
    };

    const skillsRadarData = {
        labels: historicalData[0].skills.map(skill => skill.key),
        datasets: [{
            label: 'Current Skills',
            data: historicalData[0].skills.map(skill => skill.value),
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1
        }]
    };

    const selectedSkillProgress = {
        labels: historicalData.map(data => data.date),
        datasets: [{
            label: selectedSkill,
            data: historicalData.map(data => 
                data.skills.find(skill => skill.key === selectedSkill).value
            ),
            borderColor: 'rgb(75, 192, 192)',
            tension: 0.3
        }]
    };

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Typography className='text-lighter text-pretty' variant="h4" gutterBottom>
                Cognitive Training Results
            </Typography>

            <Tabs value={selectedTab} onChange={(e, newValue) => setSelectedTab(newValue)} sx={{ mb: 3 }}>
                <Tab label="Overview" />
                <Tab label="Skills Analysis" />
                <Tab label="Category Progress" />
            </Tabs>

            {selectedTab === 0 && (
                <Grid container spacing={3}>
                    {/* Overall Score Progress */}
                    <Grid item xs={12} md={8}>
                        <Paper sx={{ p: 2 }}>
                            <Typography variant="h6" gutterBottom>
                                Overall Progress
                            </Typography>
                            <Line
                                data={{
                                    labels: historicalData.map(data => data.date),
                                    datasets: [{
                                        label: 'Overall Score',
                                        data: historicalData.map(data => data.score),
                                        borderColor: 'rgb(75, 192, 192)',
                                        tension: 0.3
                                    }]
                                }}
                            />
                        </Paper>
                    </Grid>

                    {/* Quick Stats */}
                    <Grid item xs={12} md={4}>
                        <Paper sx={{ p: 2 }}>
                            <Typography variant="h6" gutterBottom>
                                Quick Stats
                            </Typography>
                            {historicalData[0].categories.map(category => (
                                <Box key={category.key} sx={{ mb: 2 }}>
                                    <Typography variant="body2" color="text.secondary">
                                        {category.key}
                                    </Typography>
                                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                        <Box sx={{ flexGrow: 1, mr: 1 }}>
                                            <LinearProgress 
                                                variant="determinate" 
                                                value={(category.value / 800) * 100}
                                                sx={{ height: 10, borderRadius: 5 }}
                                            />
                                        </Box>
                                        <Typography variant="body2" color="text.secondary">
                                            {category.value}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Paper>
                    </Grid>

                    {/* Skills Radar */}
                    <Grid item xs={12} md={6}>
                        <Paper sx={{ p: 2 }}>
                            <Typography variant="h6" gutterBottom>
                                Skills Overview
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                This radar chart shows your proficiency across different cognitive skills. 
                                Larger area coverage indicates better overall performance.
                            </Typography>
                            <Radar data={skillsRadarData} options={radarChartOptions} />
                        </Paper>
                    </Grid>

                    {/* Category Progress */}
                    <Grid item xs={12} md={6}>
                        <Paper sx={{ p: 2 }}>
                            <Typography variant="h6" gutterBottom>
                                Category Progress
                            </Typography>
                            <Line data={categoryProgressData} />
                        </Paper>
                    </Grid>
                </Grid>
            )}

            {selectedTab === 1 && (
                <Grid container spacing={3}>
                    <Grid item xs={12} md={4}>
                        <FormControl fullWidth>
                            <InputLabel>Select Skill</InputLabel>
                            <Select
                                value={selectedSkill}
                                onChange={(e) => setSelectedSkill(e.target.value)}
                            >
                                {historicalData[0].skills.map(skill => (
                                    <MenuItem key={skill.key} value={skill.key}>
                                        {skill.key.replace(/_/g, ' ')}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        
                        <Card sx={{ mt: 3 }}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    Skill Improvement
                                </Typography>
                                <Typography variant="h4" color="primary">
                                    {calculateImprovement(historicalData, selectedSkill, 'skills')}%
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    
                    <Grid item xs={12} md={8}>
                        <Paper sx={{ p: 2 }}>
                            <Typography variant="h6" gutterBottom>
                                Skill Progress Over Time
                            </Typography>
                            <Line data={selectedSkillProgress} />
                        </Paper>
                    </Grid>
                </Grid>
            )}

            {selectedTab === 2 && (
                <Grid container spacing={3}>
                    <Grid item xs={12} md={4}>
                        <FormControl fullWidth>
                            <InputLabel>Select Task</InputLabel>
                            <Select
                                value={selectedTask}
                                onChange={(e) => setSelectedTask(e.target.value)}
                            >
                                {historicalData[0].tasks.map(task => (
                                    <MenuItem key={task.key} value={task.key}>
                                        {task.key.replace(/_/g, ' ')}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        
                        <Card sx={{ mt: 3 }}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    Task Improvement
                                </Typography>
                                <Typography variant="h4" color="primary">
                                    {calculateImprovement(historicalData, selectedTask, 'tasks')}%
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    
                    <Grid item xs={12} md={8}>
                        <Paper sx={{ p: 2 }}>
                            <Typography variant="h6" gutterBottom>
                                Task Progress Over Time
                            </Typography>
                            <Line data={selectedTaskProgress} />
                        </Paper>
                    </Grid>
                </Grid>
            )}
        </Container>
    );
};
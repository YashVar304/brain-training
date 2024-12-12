import { useState, useEffect } from 'react';
import { remarkRanges, categoryDescriptions } from '../utils/cognitiveRemarks';
import { getHistoryGamesResults, getHistoryTrainingResults } from '../utils/getLatestUserScores';
import { SkillScoreCard } from '../components/SkillCard';
import { allSkills } from '../data';
import { 
    Box, Container, Grid, Paper, Typography, 
    Tab, Tabs, Card, CardContent, LinearProgress,
    Select, MenuItem, FormControl, InputLabel,
    Accordion, AccordionSummary, AccordionDetails // Add these imports
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Line, Radar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    RadialLinearScale,
    Title,
    Tooltip,
    Legend
} from 'chart.js';


ChartJS.register(
    CategoryScale, LinearScale, PointElement, LineElement,
    RadialLinearScale, Title, Tooltip, Legend
);

export const ResultsView = () => {
  const [selectedTab, setSelectedTab] = useState(0);
    const [selectedSkill, setSelectedSkill] = useState('AUDITORY_PERCEPTION');
    const [selectedTask, setSelectedTask] = useState('MEMORY_SPAN');
    const [gamesData, setGamesData] = useState(null);
    const [trainingData, setTrainingData] = useState(null);
    console.log(trainingData);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);
                const [games, training] = await Promise.all([
                    getHistoryGamesResults(),
                    getHistoryTrainingResults()
                ]);
                setGamesData(games);
                setTrainingData(training);
            } catch (error) {
                setError(error.message);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    const calculateImprovement = (data, key, type = 'categories') => {
        const latest = data[data.length - 1][type].find(item => item.key === key)?.value || 0;
        const oldest = data[0][type].find(item => item.key === key)?.value || 0;
        return oldest !== 0 ? ((latest - oldest) / oldest * 100).toFixed(1) : '0.0';
    };

    const getRemarks = (value, type) => {
        const baseScore = 800;
        const percentage = (value / baseScore) * 100;
        
        let range = Object.values(remarkRanges).find(r => value >= r.min && value <= r.max);
        if (!range) {
            range = remarkRanges.MODERATE; // Default to moderate if no range found
        }

        const getDescription = (skill, score) => {
            return `You've demonstrated ${range.text.toLowerCase()} performance in ${skill.replace(/_/g, ' ').toLowerCase()}`;
        };
        const getskillDescription = (skill) => {
            const skillInfo = allSkills.find(s => s.key === skill);
            return skillInfo?.desc;
        }
        return { 
            text: range.text, 
            color: range.color,
            description: getDescription(type, value),
            skillDescription:getskillDescription(type)
        };
    };

    const lineChartOptions = {
        responsive: true,
        plugins: {
            legend: { position: 'top' },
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
            legend: { position: 'top' },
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

    const historicalData = trainingData || [];
    const baseScore = 800;

    const categoryProgressData = {
        labels: historicalData.map(data => data.date),
        datasets: historicalData[0]?.categories.map((category, index) => ({
            label: category.key,
            data: historicalData.map(data => 
                data.categories.find(cat => cat.key === category.key)?.value || 0
            ),
            borderColor: `hsl(${index * 45}, 70%, 50%)`,
            tension: 0.3
        })) || []
    };

    const skillsRadarData = {
        labels: historicalData[0]?.skills.map(skill => skill.key) || [],
        datasets: [{
            label: 'Current Skills',
            data: historicalData[0]?.skills.map(skill => skill.value) || [],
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
                data.skills.find(skill => skill.key === selectedSkill)?.value || 0
            ),
            borderColor: 'rgb(75, 192, 192)',
            tension: 0.3
        }]
    };
    return (
        <Container maxWidth="xl" sx={{ py: 4, bgcolor: 'background.paper', borderRadius: 2, boxShadow: 1 }}>
            <Typography className='text-dark text-pretty' variant="h4" gutterBottom>
                Cognitive Training Results
            </Typography>

            <Tabs 
                value={selectedTab} 
                onChange={(e, newValue) => setSelectedTab(newValue)} 
                sx={{ 
                    mb: 4, 
                    '& .MuiTab-root': { 
                        fontSize: '1rem', 
                        fontWeight: 'medium' 
                    } 
                }}
            >
                <Tab label="Overview" />
                <Tab label="Skills Analysis" />
                <Tab label="Category Progress" />
            </Tabs>

            {selectedTab === 0 && (
    <Grid container spacing={4}>
        <Grid item xs={12}>
            <Paper sx={{ p: 3, mb: 4 }}>
                <Typography variant="h6" gutterBottom>
                    Skill Assessment
                </Typography>
                <Grid container spacing={2}>
                    {trainingData[0].skills.map(skill => (
                        <Grid item xs={12} sm={6} md={4} key={skill.key}>
                            <Accordion>
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                    aria-controls={`${skill.key}-content`}
                                    id={`${skill.key}-header`}
                                >
                                    <SkillScoreCard
                                        skill={skill.key}
                                        score={skill.value}
                                        remarks={getRemarks(skill.value, skill.key)}
                                    />
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography variant="body2" color="text.secondary">
                                        {getRemarks(skill.value,skill.key).skillDescription}
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                        </Grid>
                    ))}
                </Grid>
            </Paper>
        </Grid>

                    {/* <Grid item xs={12} md={4}>
                        <Paper sx={{ p: 3, height: '100%', maxHeight: 600, overflow: 'auto' }}>
                            <Typography variant="h6" gutterBottom>
                                Skill Scores
                            </Typography>
                            {trainingData[0].skills.map(skill => (
                                <SkillScoreCard
                                    key={skill.key}
                                    skill={skill.key}
                                    score={skill.value}
                                    remarks={getRemarks(skill.value, skill.key)}
                                />
                            ))}
                        </Paper>
                    </Grid> */}

                    <Grid item xs={12} md={6}>
                        <Paper sx={{ p: 3, height: '100%' }}>
                            <Typography variant="h6" gutterBottom>
                                Skills Overview
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                This radar chart displays your proficiency across different cognitive skills. A larger area coverage indicates better overall performance. Each axis represents a specific cognitive skill.
                            </Typography>
                            <Radar data={skillsRadarData} options={radarChartOptions} />
                        </Paper>
                    </Grid>

                    <Grid item xs={12} md={6}>
                        <Paper sx={{ p: 3, height: '100%' }}>
                            <Typography variant="h6" gutterBottom>
                                Category Progress
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                This line chart illustrates your progress in different cognitive categories over time. Each line represents a category, allowing you to compare improvements across various aspects of cognitive function.
                            </Typography>
                            <Line data={categoryProgressData} options={lineChartOptions}/>
                        </Paper>
                    </Grid>
                </Grid>
            )}

            {selectedTab === 1 && (
                <Grid container spacing={4}>
                    <Grid item xs={12} md={4}>
                        <FormControl fullWidth>
                            <InputLabel>Select Skill</InputLabel>
                            <Select
                                value={selectedSkill}
                                onChange={(e) => setSelectedSkill(e.target.value)}
                            >
                                {trainingData[0].skills.map(skill => (
                                    <MenuItem key={skill.key} value={skill.key}>
                                        {skill.key.replace(/_/g, ' ')}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        
                        <Card sx={{ mt: 3 }}>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    Skill Progress
                                </Typography>
                                <Typography variant="h4" color="primary">
                                    {calculateImprovement(trainingData, selectedSkill, 'skills')}%
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    
                    <Grid item xs={12} md={8}>
                        <Paper sx={{ p: 3, height: '100%' }}>
                            <Typography variant="h6" gutterBottom>
                                Skill Progress Over Time
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                This chart focuses on your progress in the selected skill over time. It helps you identify trends and improvements in specific cognitive abilities.
                            </Typography>
                            <Line data={selectedSkillProgress} options={lineChartOptions}/>
                        </Paper>
                    </Grid>
                </Grid>
            )}

            {selectedTab === 2 && (
                <Grid container spacing={4}>
                    <Grid item xs={12} md={4}>
                        <FormControl fullWidth>
                            <InputLabel>Select Task</InputLabel>
                            <Select
                                value={selectedTask}
                                onChange={(e) => setSelectedTask(e.target.value)}
                            >
                                {trainingData[0].tasks.map(task => (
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
                        <Paper sx={{ p: 3, height: '100%' }}>
                            <Typography variant="h6" gutterBottom>
                                Task Progress Over Time
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                This chart shows your performance in the selected task over time. It helps you track your progress and identify areas for improvement in specific cognitive exercises.
                            </Typography>
                            <Line data={selectedTaskProgress} options={lineChartOptions}/>
                        </Paper>
                    </Grid>
                </Grid>
            )}
        </Container>
    );
};


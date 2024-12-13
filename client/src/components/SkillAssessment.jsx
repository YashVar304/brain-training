import { useState } from 'react';
import { useAppSelector } from '../store/hooks';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AnimatedLockIcon } from './AnimatedLockIcon';
import { Popover, Button, Typography, Box } from '@mui/material';
import { Accordion, AccordionSummary, AccordionDetails} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
export default function SkillAssessment() {
    const { isAssessed } = useAppSelector((state) => state.user);
    const { data: trainingData } = useAppSelector((state) => state.training);
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState(null);
 const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };
      const getSkillRemark = (score) => {
        if (score >= 90) return { text: 'Very High', color: '#22c55e' };
        if (score >= 70) return { text: 'High', color: '#3b82f6' };
        if (score >= 50) return { text: 'Moderate', color: '#f59e0b' };
        if (score >= 30) return { text: 'Low', color: '#ef4444' };
        return { text: 'Very Low', color: '#7f1d1d' };
    };
    const open = Boolean(anchorEl);
    const id = open ? 'cognitive-skills-popover' : undefined;

    const renderCognitiveSkills = () => {
        if (!isAssessed) {
            return (
                <div onClick={handleClick} className="space-y-2 relative">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-700 opacity-60">Cognitive Skills</span>
                        <span className="text-purple-600 opacity-60">Not Assessed</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full">
                        <div className="h-2 bg-gray-400 rounded-full" style={{ width: '100%' }}></div>
                    </div>
                    <motion.button
                        className="absolute inset-0 flex items-center justify-center bg-gray-100 bg-opacity-75 rounded-lg cursor-pointer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        aria-describedby={id}
                    >
                        <AnimatedLockIcon />
                    </motion.button>
                </div>
            );
        }

        return (
            <Accordion>
                <AccordionSummary 
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="cognitive-skills-content"
                    id="cognitive-skills-header"
                >
                    <div className="w-full">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-700">Cognitive Skills</span>
                            <span className="text-purple-600">Assessed</span>
                        </div>
                        <div className="h-2 bg-gray-200 rounded-full">
                            <div 
                                className="h-2 bg-purple-600 rounded-full" 
                                style={{ width: '100%' }}
                            ></div>
                        </div>
                    </div>
                </AccordionSummary>
                <AccordionDetails>
                    <div className="space-y-4">
                        {trainingData?.[0]?.skills.map((skill) => {
                            const remark = getSkillRemark(skill.value);
                            return (
                                <div key={skill.key} className="flex items-center justify-between">
                                    <div className="flex-1">
                                        <Typography variant="body2" className="text-gray-700">
                                            {skill.key.replace(/_/g, ' ')}
                                        </Typography>
                                        <div className="h-2 bg-gray-200 rounded-full mt-1">
                                            <div 
                                                className="h-2 rounded-full transition-all duration-300"
                                                style={{ 
                                                    width: `${(skill.value / 800) * 100}%`,
                                                    backgroundColor: remark.color 
                                                }}
                                            ></div>
                                        </div>
                                    </div>
                                    <Typography 
                                        variant="caption" 
                                        style={{ color: remark.color }}
                                        className="ml-4 font-medium"
                                    >
                                        {remark.text}
                                    </Typography>
                                </div>
                            );
                        })}
                    </div>
                </AccordionDetails>
            </Accordion>
        );
    };

    return (
        <div className="min-h-screen bg-dark-bg p-8">
            <div className="mx-auto max-w-4xl">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Skills Assessment</h1>
                    <p className="text-gray-600">Let's evaluate your skills and competencies</p>
                </div>

                {/* Assessment Progress */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Your Assessment Progress</h2>
                    <div className="grid grid-cols-3 md:grid-cols-1 gap-6">
                        {/* Technical Skills */}
                        <div className="space-y-2 ">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-700">Technical Skills</span>
                                <span className="text-purple-600">8/10</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-600 rounded-full" style={{ width: '80%' }}></div>
                            </div>
                        </div>
                        {/* Soft Skills */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-700">Soft Skills</span>
                                <span className="text-purple-600">6/10</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-600 rounded-full" style={{ width: '60%' }}></div>
                            </div>
                        </div>
                        {renderCognitiveSkills()}
                    </div>
                </div>

                {/* Skills Matrix */}
                <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-6">Skills Matrix</h2>
                    <div className="space-y-6">
                        {/* Problem Solving */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-700">Problem Solving</span>
                                <span className="text-purple-600">85%</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-600 rounded-full" style={{ width: '85%' }}></div>
                            </div>
                        </div>
                        {/* Communication */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-700">Communication</span>
                                <span className="text-purple-600">75%</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-600 rounded-full" style={{ width: '75%' }}></div>
                            </div>
                        </div>
                        {/* Leadership */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-700">Leadership</span>
                                <span className="text-purple-600">70%</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-600 rounded-full" style={{ width: '70%' }}></div>
                            </div>
                        </div>
                        {/* Adaptability */}
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-700">Adaptability</span>
                                <span className="text-purple-600">90%</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full">
                                <div className="h-2 bg-purple-600 rounded-full" style={{ width: '90%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="flex justify-end gap-4">
                    <button className="px-4 py-2 text-gray-700 border rounded-lg hover:bg-gray-50 transition-colors">
                        Download Report
                    </button>
                    <button className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors">
                        Continue to Recommendations
                    </button>
                </div>
                </div>
                         {/* MUI Popover */}
            <Popover
                id={id}
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'center',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'center',
                }}
            >
                <Box sx={{ p: 2, maxWidth: 300 }}>
                    <Typography variant="h6" component="h3" gutterBottom>
                        Assess Your Cognitive Skills
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2 }}>
                        Take a quick assessment to evaluate your cognitive skills and unlock personalized insights.
                    </Typography>
                    <Button
                        fullWidth
                        variant="contained"
                        onClick={() => {
                            navigate('/activity/play?type=ASSESSMENT&key=GENERAL_ASSESSMENT',)
                            handleClose();
                        }}
                        sx={{
                            backgroundColor: '#9333ea',
                            '&:hover': {
                                backgroundColor: '#7e22ce',
                            },
                        }}
                    >
                        Start Assessment
                    </Button>
                </Box>
            </Popover>
                </div>
    )
}

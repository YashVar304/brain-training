import React from 'react';
import { motion } from 'framer-motion';
import LockIcon from '@mui/icons-material/Lock';

export const AnimatedLockIcon=() => {
    return (
        <motion.div
            animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 0, 360],
            }}
            transition={{
                duration: 2,
                ease: "easeInOut",
                times: [0, 0.5, 1],
                repeat: Infinity,
                repeatDelay: 1
            }}
        >
            <LockIcon sx={{ fontSize: 24, color: '#9333ea' }} />
        </motion.div>
    );
};
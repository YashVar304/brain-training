const Streak = require('../Models/streakModel');

const updateStreak = async (userId) => {
    const today = new Date();
    const startOfToday = new Date(today.setHours(0, 0, 0, 0));
  
    let streak = await Streak.findOne({ userId });
  
    if (!streak) {
      // If no streak record exists, create one
      streak = new Streak({
        userId,
        currentStreak: 1,
        lastActiveDate: startOfToday
      });
    } else {
      const lastActiveDate = new Date(streak.lastActiveDate);
      const daysDifference = Math.floor((startOfToday - lastActiveDate) / (1000 * 60 * 60 * 24));
  
      if (daysDifference === 1) {
        // Increment streak if user logs in the next day
        streak.currentStreak += 1;
        streak.lastActiveDate = startOfToday;
        if (streak.currentStreak > streak.maxStreak) {
          streak.maxStreak = streak.currentStreak;
        }
      } else if (daysDifference > 1) {
        // Reset streak if user misses more than one day
        streak.currentStreak = 1;
        streak.lastActiveDate = startOfToday;
      }
    }
  
    await streak.save();
    return streak;
  };
  
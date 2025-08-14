// solution.js
function solution(D) {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dayValues = {};
  
    Object.entries(D).forEach(([dateStr, value]) => {
        const date = new Date(dateStr);
        const dayName = dayNames[date.getDay()];
        
        if (!dayValues[dayName]) {
            dayValues[dayName] = 0;
        }
        dayValues[dayName] += parseInt(value);
    });
 
    const availableDays = Object.keys(dayValues);

    const result = { ...dayValues };
    
    dayNames.forEach((day, dayIndex) => {
        if (!(day in result)) {
          
            let prevDay = null, nextDay = null;
            let prevValue = 0, nextValue = 0;
          
            for (let offset = 1; offset <= 6; offset++) {
                const checkIndex = (dayIndex - offset + 7) % 7;
                const checkDay = dayNames[checkIndex];
                if (checkDay in dayValues) {
                    prevDay = checkDay;
                    prevValue = dayValues[checkDay];
                    break;
                }
            }
    
            for (let offset = 1; offset <= 6; offset++) {
                const checkIndex = (dayIndex + offset) % 7;
                const checkDay = dayNames[checkIndex];
                if (checkDay in dayValues) {
                    nextDay = checkDay;
                    nextValue = dayValues[checkDay];
                    break;
                }
            }
        
            if (prevDay && nextDay) {
                result[day] = Math.round((prevValue + nextValue) / 2);
            }
        }
    });
    
    return result;
}

module.exports = solution;
const solution = require('./solution');

describe('Date Dictionary Solution Tests', () => {
    test('Basic functionality with all days present', () => {
        const input = {
            '2020-01-01': 4,  // Wed
            '2020-01-02': 4,  // Thu
            '2020-01-03': 6,  // Fri
            '2020-01-04': 8,  // Sat
            '2020-01-05': 2,  // Sun
            '2020-01-06': 6,  // Mon
            '2020-01-07': 2,  // Tue
            '2020-01-08': -2  // Wed
        };
        
        const expected = {
            'Sun': 2,
            'Mon': 6,
            'Tue': 2,
            'Wed': 2,  // 4 + (-2) = 2
            'Thu': 4,
            'Fri': 6,
            'Sat': 8
        };
        
        expect(solution(input)).toEqual(expected);
    });
    
    test('Interpolation for missing days', () => {
        const input = {
            
            '2020-01-06': 6,   // Mon
            '2020-01-07': 4,   // Tue
            '2020-01-08': 6,   // Wed
            '2020-01-11': 12,  // Sat
            '2020-01-12': 14   // Sun
        };
        
        const result = solution(input);
        
        expect(result['Mon']).toBe(6);
        expect(result['Tue']).toBe(4);
        expect(result['Wed']).toBe(6);
        expect(result['Sat']).toBe(12);
        expect(result['Sun']).toBe(14);
        
        
        expect(result['Thu']).toBe(9);
       
        expect(result['Fri']).toBe(9);
    });
    
    test('Multiple dates on same day', () => {
        const input = {
            '2020-01-06': 5,   // Mon
            '2020-01-13': 3,   // Mon (another Monday)
            '2020-01-12': 10   // Sun
        };
        
        const result = solution(input);
        expect(result['Mon']).toBe(8); // 5 + 3 = 8
        expect(result['Sun']).toBe(10);
    });
    
    test('Negative values', () => {
        const input = {
            '2020-01-06': -5,  // Mon
            '2020-01-07': 10,  // Tue
            '2020-01-12': -3   // Sun
        };
        
        const result = solution(input);
        expect(result['Mon']).toBe(-5);
        expect(result['Tue']).toBe(10);
        expect(result['Sun']).toBe(-3);
    });
    
    test('Edge case with only Mon and Sun', () => {
        const input = {
            '2020-01-06': 12,  // Mon
            '2020-01-12': 6    // Sun
        };
        
        const result = solution(input);
        expect(result['Mon']).toBe(12);
        expect(result['Sun']).toBe(6);

        ['Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach(day => {
            expect(result[day]).toBe(9);
        });
    });
    
    test('Different years and date ranges', () => {
        const input = {
            '1970-01-01': 100, // Thu
            '2099-12-31': 200  // Thu 
        };
        
        const result = solution(input);
        expect(result['Thu']).toBe(300); 
    });
});
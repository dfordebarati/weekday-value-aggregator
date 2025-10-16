const { solution } = require('./solution');

describe('solution()', () => {
  test('sums values by weekday correctly', () => {
    const D = {
      '2020-01-01': 4, // Wed
      '2020-01-02': 4, // Thu
      '2020-01-03': 6, // Fri
      '2020-01-04': 8, // Sat
      '2020-01-05': 2, // Sun
      '2020-01-06': -6, // Mon
      '2020-01-07': 2, // Tue
      '2020-01-08': -2 // Wed
    };
    const expected = {
      Mon: -6, Tue: 2, Wed: 2, Thu: 4, Fri: 6, Sat: 8, Sun: 2
    };
    expect(solution(D)).toEqual(expected);
  });

  test('fills missing days using mean of prev and next', () => {
    const D = {
      '2020-01-01': 6, // Wed
      '2020-01-04': 12, // Sat
      '2020-01-05': 14, // Sun
      '2020-01-06': 2, // Mon
      '2020-01-07': 4 // Tue
    };
    const expected = {
      Mon: 2, Tue: 4, Wed: 6, Thu: 8, Fri: 10, Sat: 12, Sun: 14
    };
    expect(solution(D)).toEqual(expected);
  });
});

export function calculateGrade(marks) {
  if (typeof marks !== 'number' || !Number.isFinite(marks) || marks < 0 || marks > 100) {
    throw new RangeError('Marks must be a finite number from 0 to 100');
  }
  if (marks >= 85) return 'A';
  if (marks >= 80) return 'A-';
  if (marks >= 75) return 'B+';
  if (marks >= 70) return 'B';
  if (marks >= 65) return 'B-';
  if (marks >= 60) return 'C+';
  if (marks >= 50) return 'C';
  return 'F';
}

export function calculateAverage(marks) {
  if (!Array.isArray(marks) || marks.length === 0) {
    throw new TypeError('At least one course mark is required');
  }
  marks.forEach((mark) => calculateGrade(mark));
  return marks.reduce((total, mark) => total + mark, 0) / marks.length;
}

const POINTS_BY_GRADE = {
  A: 4.0, 'A-': 3.7, 'B+': 3.3, B: 3.0, 'B-': 2.7, 'C+': 2.3, C: 2.0, F: 0
};

export function calculateGPA(marks) {
  if (!Array.isArray(marks) || marks.length === 0) {
    throw new TypeError('At least one course mark is required');
  }
  return marks.reduce((total, mark) => total + POINTS_BY_GRADE[calculateGrade(mark)], 0) / marks.length;
}

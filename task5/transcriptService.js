import Student from './Student.js';
import { calculateAverage, calculateGPA, calculateGrade } from './gradeUtils.js';

export function processTranscriptJSON(rawData) {
  let records;
  try {
    records = JSON.parse(rawData);
  } catch (error) {
    throw new SyntaxError(`Malformed transcript JSON: ${error.message}`, { cause: error });
  }
  if (!Array.isArray(records)) throw new TypeError('Transcript JSON must contain an array');

  const ids = new Set();
  return records.map((record, index) => {
    if (record === null || typeof record !== 'object' || Array.isArray(record)) {
      throw new TypeError(`Student at index ${index} must be an object`);
    }
    if (record.id === undefined || record.id === null || String(record.id).trim() === '') {
      throw new TypeError(`Student at index ${index} is missing an ID`);
    }
    if (ids.has(record.id)) throw new TypeError(`Duplicate student ID: ${record.id}`);
    ids.add(record.id);
    if (typeof record.name !== 'string' || record.name.trim() === '') {
      throw new TypeError(`Student ${record.id} is missing a name`);
    }
    if (!Array.isArray(record.courses) || record.courses.length === 0) {
      throw new TypeError(`Student ${record.id} must have at least one course`);
    }

    const courses = record.courses.map((course, courseIndex) => {
      if (course === null || typeof course !== 'object' || Array.isArray(course)) {
        throw new TypeError(`Course ${courseIndex} for student ${record.id} must be an object`);
      }
      if (typeof course.code !== 'string' || course.code.trim() === '') {
        throw new TypeError(`Course ${courseIndex} for student ${record.id} is missing a code`);
      }
      return { code: course.code.trim(), marks: course.marks, grade: calculateGrade(course.marks) };
    });
    const marks = courses.map((course) => course.marks);
    return new Student(record.id, record.name.trim(), courses, calculateAverage(marks), calculateGPA(marks));
  });
}

export function createTranscriptReport(rawData) {
  const students = processTranscriptJSON(rawData);
  return { generatedAt: new Date().toISOString(), studentCount: students.length, students };
}

export function serializeTranscriptReport(rawData) {
  return JSON.stringify(createTranscriptReport(rawData), null, 2);
}

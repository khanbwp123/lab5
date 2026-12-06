import TranscriptStudent from './Student.js';
import {
  calculateAverage as averageMarks,
  calculateGPA,
  calculateGrade
} from './gradeUtils.js';
import { createTranscriptReport, serializeTranscriptReport } from './transcriptService.js';

export function runTranscriptDemo() {
  const rawData = JSON.stringify([
    {
      id: 101,
      name: 'Ali',
      courses: [{ code: 'CS301', marks: 81 }, { code: 'CS302', marks: 74 }]
    }
  ]);
  try {
    const report = createTranscriptReport(rawData);
    console.log('Average:', averageMarks(report.students[0].courses.map((course) => course.marks)));
    console.log('GPA:', calculateGPA(report.students[0].courses.map((course) => course.marks)));
    console.log('Grade:', calculateGrade(81));
    console.log('Default import:', report.students[0] instanceof TranscriptStudent);
    console.log(serializeTranscriptReport(rawData));
    try {
      createTranscriptReport('{ malformed');
    } catch (error) {
      console.log('Malformed JSON:', error.name);
    }
  } catch (error) {
    console.error('Transcript processing error:', error.name, error.message);
  } finally {
    console.log('Transcript processing finished.');
  }
}

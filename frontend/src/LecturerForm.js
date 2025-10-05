import React, { useState } from 'react';

export default function LecturerForm({ user }) {
  const [faculty, setFaculty] = useState('');
  const [className, setClassName] = useState('');
  const [week, setWeek] = useState('');
  const [dateOfLecture, setDateOfLecture] = useState('');
  const [courseName, setCourseName] = useState('');
  const [courseCode, setCourseCode] = useState('');
  const [studentsPresent, setStudentsPresent] = useState('');
  const [totalStudents, setTotalStudents] = useState('');
  const [venue, setVenue] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');
  const [topic, setTopic] = useState('');
  const [outcomes, setOutcomes] = useState('');
  const [recommendations, setRecommendations] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const reportData = {
      faculty_name: faculty,
      class_name: className,
      week,
      date_of_lecture: dateOfLecture,
      course_name: courseName,
      course_code: courseCode,
      lecturer_name: user.username,
      students_present: studentsPresent,
      total_students: totalStudents,
      venue,
      scheduled_time: scheduledTime,
      topic_taught: topic,
      learning_outcomes: outcomes,
      lecturer_recommendations: recommendations,
      created_by: user.id
    };

    try {
      const res = await fetch('http://localhost:5000/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reportData)
      });
      const j = await res.json();
      if (res.ok) alert('Report submitted successfully');
      else alert(j.error || 'Submission failed');
    } catch (err) {
      alert('Failed to connect to server');
    }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 600 }}>
      <h2>Lecturer Reporting Form</h2>
      <input placeholder='Faculty Name' value={faculty} onChange={e => setFaculty(e.target.value)} /><br/>
      <input placeholder='Class Name' value={className} onChange={e => setClassName(e.target.value)} /><br/>
      <input placeholder='Week' value={week} onChange={e => setWeek(e.target.value)} /><br/>
      <input type='date' placeholder='Date of Lecture' value={dateOfLecture} onChange={e => setDateOfLecture(e.target.value)} /><br/>
      <input placeholder='Course Name' value={courseName} onChange={e => setCourseName(e.target.value)} /><br/>
      <input placeholder='Course Code' value={courseCode} onChange={e => setCourseCode(e.target.value)} /><br/>
      <input placeholder='Actual Students Present' value={studentsPresent} onChange={e => setStudentsPresent(e.target.value)} /><br/>
      <input placeholder='Total Students' value={totalStudents} onChange={e => setTotalStudents(e.target.value)} /><br/>
      <input placeholder='Venue' value={venue} onChange={e => setVenue(e.target.value)} /><br/>
      <input placeholder='Scheduled Time' value={scheduledTime} onChange={e => setScheduledTime(e.target.value)} /><br/>
      <input placeholder='Topic Taught' value={topic} onChange={e => setTopic(e.target.value)} /><br/>
      <textarea placeholder='Learning Outcomes' value={outcomes} onChange={e => setOutcomes(e.target.value)} /><br/>
      <textarea placeholder='Recommendations' value={recommendations} onChange={e => setRecommendations(e.target.value)} /><br/>
      <button type='submit'>Submit Report</button>
    </form>
  );
}

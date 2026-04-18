import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Common/AuthContext';
import '../Styles/Form.css';

const AddResult = () => {
  const [formData, setFormData] = useState({
    studentId: '',
    studentName: '',
    subjectCode: '',
    subjectName: '',
    testName: '',
    semester: '',
    date: '',
    maxMarks: 100,
    passMarks: 40,
    marks: '',
    result: 'Pass'
  });
  const [students, setStudents] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { addResult } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    // Load students from users.txt (only students)
    const loadStudents = async () => {
      try {
        const response = await fetch('/data/users.txt');
        if (response.ok) {
          const text = await response.text();
          const userLines = text.trim().split('\n').filter(line => line.trim());
          const studentList = userLines
            .map(line => {
              const [email, password, role] = line.split(',');
              return { email: email.trim(), password: password.trim(), role: role.trim() };
            })
            .filter(user => user.role === 'student')
            .map(user => ({
              id: user.email,
              name: user.email.split('@')[0],
              email: user.email
            }));
          setStudents(studentList);
        }
      } catch (error) {
        console.error('Error loading students:', error);
      }
    };
    loadStudents();
  }, []);

  const handleStudentChange = (e) => {
    const studentId = e.target.value;
    const student = students.find(s => s.id === studentId);
    setFormData({
      ...formData,
      studentId,
      studentName: student ? student.name : '',
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedData = { ...formData, [name]: value };

    // Auto-calculate result based on marks
    if (name === 'marks' && value !== '') {
      const marks = parseFloat(value);
      const passMarks = parseFloat(formData.passMarks);
      updatedData.result = marks >= passMarks ? 'Pass' : 'Fail';
    }

    // Auto-set pass marks to 40% of max marks
    if (name === 'maxMarks') {
      updatedData.passMarks = Math.ceil(parseFloat(value) * 0.4);
      // Recalculate result if marks are already entered
      if (formData.marks !== '') {
        const marks = parseFloat(formData.marks);
        updatedData.result = marks >= updatedData.passMarks ? 'Pass' : 'Fail';
      }
    }

    setFormData(updatedData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!formData.studentId || !formData.subjectName || !formData.marks) {
        throw new Error('Please fill in all required fields');
      }

      if (parseFloat(formData.marks) > parseFloat(formData.maxMarks)) {
        throw new Error('Marks cannot be greater than max marks');
      }

      const resultData = {
        ...formData,
        marks: parseFloat(formData.marks),
        maxMarks: parseFloat(formData.maxMarks),
        passMarks: parseFloat(formData.passMarks),
        createdAt: new Date()
      };

      await addResult(resultData);
      navigate('/faculty-dashboard');
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/faculty-dashboard');
  };

  return (
    <div className="form-container">
      <div className="form-box">
        <h1>➕ Add Student Marks</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Student *</label>
              <select
                value={formData.studentId}
                onChange={handleStudentChange}
                required
              >
                <option value="">Select a student</option>
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.name} ({student.email})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Semester *</label>
              <select
                name="semester"
                value={formData.semester}
                onChange={handleChange}
                required
              >
                <option value="">Select Semester</option>
                <option value="Semester 1">Semester 1</option>
                <option value="Semester 2">Semester 2</option>
                <option value="Semester 3">Semester 3</option>
                <option value="Semester 4">Semester 4</option>
                <option value="Semester 5">Semester 5</option>
                <option value="Semester 6">Semester 6</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Subject Code *</label>
              <input
                type="text"
                name="subjectCode"
                value={formData.subjectCode}
                onChange={handleChange}
                placeholder="e.g., MATH101"
                required
              />
            </div>

            <div className="form-group">
              <label>Subject Name *</label>
              <input
                type="text"
                name="subjectName"
                value={formData.subjectName}
                onChange={handleChange}
                placeholder="e.g., Mathematics"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Test Name *</label>
              <select
                name="testName"
                value={formData.testName}
                onChange={handleChange}
                required
              >
                <option value="">Select Test Type</option>
                <option value="Assignment">Assignment</option>
                <option value="CIA">CIA</option>
                <option value="Mid Term">Mid Term</option>
                <option value="Final Exam">Final Exam</option>
                <option value="Quiz">Quiz</option>
              </select>
            </div>

            <div className="form-group">
              <label>Date *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>
          </div>



          <div className="form-row">
            <div className="form-group">
              <label>Max Marks *</label>
              <input
                type="number"
                name="maxMarks"
                value={formData.maxMarks}
                onChange={handleChange}
                min="1"
                required
              />
            </div>

            <div className="form-group">
              <label>Pass Marks</label>
              <input
                type="number"
                name="passMarks"
                value={formData.passMarks}
                onChange={handleChange}
                min="0"
                readOnly
              />
            </div>

            <div className="form-group">
              <label>Marks Obtained *</label>
              <input
                type="number"
                name="marks"
                value={formData.marks}
                onChange={handleChange}
                min="0"
                max={formData.maxMarks}
                placeholder="0"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Result</label>
            <select
              name="result"
              value={formData.result}
              onChange={handleChange}
            >
              <option value="Pass">Pass</option>
              <option value="Fail">Fail</option>
              <option value="Absent">Absent</option>
            </select>
          </div>

          {error && <p className="error">{error}</p>}

          <div className="form-actions">
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Adding...' : 'Add Marks'}
            </button>
            <button type="button" className="cancel-btn" onClick={handleBack}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddResult;
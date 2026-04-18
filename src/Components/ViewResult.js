import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../Common/AuthContext';
import '../Styles/Form.css';

const EditResult = () => {
  const { resultId } = useParams();
  const { updateResult, getAllResults } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchResult = async () => {
      if (resultId) {
        try {
          const results = await getAllResults();
          const result = results.find(r => r.id === resultId);
          if (result) {
            setFormData({
              ...result,
              fromHr: result.timeSlot ? result.timeSlot.split(' - ')[0] : '',
              toHr: result.timeSlot ? result.timeSlot.split(' - ')[1] : ''
            });
          }
        } catch (error) {
          console.error('Error fetching result:', error);
        }
      }
    };
    fetchResult();
  }, [resultId, getAllResults]);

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
      if (!formData.subjectName || !formData.marks) {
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
        timeSlot: `${formData.fromHr} - ${formData.toHr}`,
        updatedAt: new Date()
      };

      delete resultData.id; // Remove id from data to update
      await updateResult(formData.id, resultData);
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

  if (!formData) {
    return <div className="loading">Loading result details...</div>;
  }

  return (
    <div className="form-container">
      <div className="form-box">
        <h1>✏️ Edit Student Marks</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Student Name</label>
              <input
                type="text"
                value={formData.studentName}
                disabled
              />
            </div>

            <div className="form-group">
              <label>Semester</label>
              <input
                type="text"
                value={formData.semester}
                disabled
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Subject Code</label>
              <input
                type="text"
                name="subjectCode"
                value={formData.subjectCode}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Subject Name *</label>
              <input
                type="text"
                name="subjectName"
                value={formData.subjectName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Test Name</label>
              <input
                type="text"
                value={formData.testName}
                disabled
              />
            </div>

            <div className="form-group">
              <label>Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Day</label>
              <input
                type="text"
                value={formData.day}
                disabled
              />
            </div>

            <div className="form-group">
              <label>From Hour</label>
              <input
                type="time"
                name="fromHr"
                value={formData.fromHr}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>To Hour</label>
              <input
                type="time"
                name="toHr"
                value={formData.toHr}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Max Marks</label>
              <input
                type="number"
                name="maxMarks"
                value={formData.maxMarks}
                onChange={handleChange}
                min="1"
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
              {loading ? 'Updating...' : 'Update Marks'}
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

export default EditResult;
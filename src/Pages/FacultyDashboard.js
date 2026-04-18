import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Common/AuthContext';
import '../Styles/Dashboard.css';

const FacultyDashboard = () => {
  const { user, logout, getAllResults, deleteResult } = useAuth();
  const navigate = useNavigate();
  const [results, setResults] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState('All Students');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      const allResults = await getAllResults();
      setResults(allResults);
      setFilteredResults(allResults);
      setLoading(false);
    };
    fetchResults();
  }, [getAllResults]);

  useEffect(() => {
    let filtered = results;

    if (selectedStudent !== 'All Students') {
      filtered = filtered.filter(result => result.studentName === selectedStudent);
    }

    setFilteredResults(filtered);
  }, [results, selectedStudent]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleAddResult = () => {
    navigate('/add-result');
  };

  const handleEditResult = (resultId) => {
    navigate(`/edit-result/${resultId}`);
  };

  const handleDeleteResult = async (resultId) => {
    if (window.confirm('Are you sure you want to delete this result?')) {
      try {
        await deleteResult(resultId);
        // Refresh results
        const allResults = await getAllResults();
        setResults(allResults);
      } catch (error) {
        console.error('Error deleting result:', error);
        alert('Failed to delete result');
      }
    }
  };

  const getUniqueStudents = () => {
    const students = [...new Set(results.map(r => r.studentName))];
    return ['All Students', ...students];
  };

  if (loading) {
    return <div className="loading">Loading results...</div>;
  }

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="nav-brand">
          <h2>👨‍🏫 Faculty Portal</h2>
        </div>
        <div className="nav-content">
          <span className="user-info">Welcome, {user?.name}</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>Manage Student Marks</h1>
          <div className="header-buttons">
            <button className="add-btn" onClick={handleAddResult}>
              ➕ Add New Marks
            </button>
            <button className="admin-btn" onClick={() => navigate('/admin-panel')}>
              ⚙️ Admin Panel
            </button>
          </div>
        </div>

        <div className="filters-section">
          <div className="filter-group">
            <label>Filter by Student:</label>
            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              className="filter-select"
            >
              {getUniqueStudents().map(student => (
                <option key={student} value={student}>{student}</option>
              ))}
            </select>
          </div>
        </div>

        {filteredResults.length === 0 ? (
          <div className="no-data">
            <p>No results found.</p>
          </div>
        ) : (
          <div className="results-table-container">
            <table className="results-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Subject</th>
                  <th>Test</th>
                  <th>Semester</th>
                  <th>Date</th>
                  <th>Max Marks</th>
                  <th>Marks</th>
                  <th>Result</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredResults.map((result) => (
                  <tr key={result.id} className="result-row">
                    <td>{result.studentName}</td>
                    <td>{result.subjectName} ({result.subjectCode})</td>
                    <td>{result.testName}</td>
                    <td>{result.semester}</td>
                    <td>{result.date}</td>
                    <td>{result.maxMarks}</td>
                    <td>{result.marks}</td>
                    <td>
                      <span className={`result-badge ${result.result?.toLowerCase()}`}>
                        {result.result}
                      </span>
                    </td>
                    <td>
                      <button
                        className="edit-btn"
                        onClick={() => handleEditResult(result.id)}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDeleteResult(result.id)}
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default FacultyDashboard;
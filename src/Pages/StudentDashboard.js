import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Common/AuthContext';
import '../Styles/Dashboard.css';

const StudentDashboard = () => {
  const { user, logout, getStudentResults } = useAuth();
  const navigate = useNavigate();
  const [results, setResults] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [semesterFilter, setSemesterFilter] = useState('All Semester');
  const [testFilter, setTestFilter] = useState('All Tests');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      if (user?.email) {
        const studentResults = await getStudentResults(user.email);
        setResults(studentResults);
        setFilteredResults(studentResults);
        setLoading(false);
      }
    };
    fetchResults();
  }, [user, getStudentResults]);

  useEffect(() => {
    let filtered = results;

    if (semesterFilter !== 'All Semester') {
      filtered = filtered.filter(result => result.semester === semesterFilter);
    }

    if (testFilter !== 'All Tests') {
      filtered = filtered.filter(result => result.testName === testFilter);
    }

    setFilteredResults(filtered);
  }, [results, semesterFilter, testFilter]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const getResultColor = (result) => {
    switch (result?.toLowerCase()) {
      case 'pass': return 'pass';
      case 'fail': return 'fail';
      case 'absent': return 'absent';
      default: return '';
    }
  };

  const getUniqueSemesters = () => {
    const semesters = [...new Set(results.map(r => r.semester))];
    return ['All Semester', ...semesters];
  };

  const getUniqueTests = () => {
    const tests = [...new Set(results.map(r => r.testName))];
    return ['All Tests', ...tests];
  };

  if (loading) {
    return <div className="loading">Loading your results...</div>;
  }

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="nav-brand">
          <h2>📚 Academic Portal</h2>
        </div>
        <div className="nav-content">
          <span className="user-info">Welcome, {user?.name}</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <h1>My Scorings in my Institution</h1>

        <div className="filters-section">
          <div className="filter-group">
            <label>Semester:</label>
            <select
              value={semesterFilter}
              onChange={(e) => setSemesterFilter(e.target.value)}
              className="filter-select"
            >
              {getUniqueSemesters().map(semester => (
                <option key={semester} value={semester}>{semester}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Test Name:</label>
            <select
              value={testFilter}
              onChange={(e) => setTestFilter(e.target.value)}
              className="filter-select"
            >
              {getUniqueTests().map(test => (
                <option key={test} value={test}>{test}</option>
              ))}
            </select>
          </div>
        </div>

        {filteredResults.length === 0 ? (
          <div className="no-data">
            <p>No results found for the selected filters.</p>
          </div>
        ) : (
          <div className="results-table-container">
            <table className="results-table">
              <thead>
                <tr>
                  <th>Sub</th>
                  <th>Subject Code</th>
                  <th>Subject Name</th>
                  <th>Date</th>
                  <th>Day</th>
                  <th>From Hr / To Hr</th>
                  <th>Max Mark</th>
                  <th>To Pass</th>
                  <th>Marks</th>
                  <th>Result</th>
                </tr>
              </thead>
              <tbody>
                {filteredResults.map((result, index) => (
                  <tr key={result.id || index} className="result-row">
                    <td>{index + 1}</td>
                    <td>{result.subjectCode || 'N/A'}</td>
                    <td>{result.subjectName || result.subject}</td>
                    <td>{result.date || 'N/A'}</td>
                    <td>{result.day || 'N/A'}</td>
                    <td>{result.timeSlot || `${result.fromHr || 'N/A'} - ${result.toHr || 'N/A'}`}</td>
                    <td>{result.maxMarks || result.total || 'N/A'}</td>
                    <td>{result.passMarks || Math.ceil((result.maxMarks || result.total || 0) * 0.4)}</td>
                    <td>{result.marks !== undefined ? result.marks : 'N/A'}</td>
                    <td>
                      <span className={`result-badge ${getResultColor(result.result)}`}>
                        {result.result || 'N/A'}
                      </span>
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

export default StudentDashboard; 
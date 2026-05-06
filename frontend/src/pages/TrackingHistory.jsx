import React, { useState, useEffect } from 'react';
import { trackingAPI } from '../services/api';
import '../styles/tracking.css';

const TrackingHistory = () => {
  const [tracking, setTracking] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dateFilter, setDateFilter] = useState({
    startDate: '',
    endDate: '',
  });

  useEffect(() => {
    fetchTrackingHistory();
  }, [dateFilter]);

  const fetchTrackingHistory = async () => {
    try {
      setLoading(true);
      const res = await trackingAPI.getHistory(
        null,
        dateFilter.startDate,
        dateFilter.endDate
      );
      setTracking(res.data);
    } catch (error) {
      console.error('Error fetching tracking history:', error);
      alert('Failed to load tracking history');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Taken':
        return '#4CAF50';
      case 'Missed':
        return '#FF6B6B';
      case 'Skipped':
        return '#FFC107';
      default:
        return '#999';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Taken':
        return '✅';
      case 'Missed':
        return '❌';
      case 'Skipped':
        return '⏭️';
      default:
        return '⚪';
    }
  };

  if (loading) {
    return <div className="loading">Loading tracking history...</div>;
  }

  return (
    <div className="tracking-container">
      <h1>📊 Tracking History</h1>

      {/* Date Filter */}
      <div className="tracking-filter">
        <div className="filter-group">
          <label>Start Date:</label>
          <input
            type="date"
            value={dateFilter.startDate}
            onChange={(e) =>
              setDateFilter({ ...dateFilter, startDate: e.target.value })
            }
          />
        </div>
        <div className="filter-group">
          <label>End Date:</label>
          <input
            type="date"
            value={dateFilter.endDate}
            onChange={(e) =>
              setDateFilter({ ...dateFilter, endDate: e.target.value })
            }
          />
        </div>
      </div>

      {/* Tracking List */}
      {tracking.length === 0 ? (
        <div className="no-data">No tracking records found</div>
      ) : (
        <div className="tracking-list">
          {tracking.map((record) => (
            <div key={record._id} className="tracking-item">
              <div className="tracking-info">
                <h3>{record.medicineId?.medicineName || 'Unknown Medicine'}</h3>
                <p>{new Date(record.date).toLocaleDateString()}</p>
                <p className="dosage">{record.medicineId?.dosage}</p>
              </div>
              <div
                className="tracking-status"
                style={{ backgroundColor: getStatusColor(record.takenStatus) }}
              >
                <span>{getStatusIcon(record.takenStatus)}</span>
                <p>{record.takenStatus}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TrackingHistory;

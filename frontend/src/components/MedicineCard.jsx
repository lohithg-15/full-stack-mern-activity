import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { medicineAPI, trackingAPI } from '../services/api';
import '../styles/medicine-card.css';

const MedicineCard = ({ medicine, onRefresh, onDelete }) => {
  const [showTracking, setShowTracking] = useState(false);

  // Compute display status: if endDate has passed and status is Active, show Completed
  const getDisplayStatus = () => {
    if (medicine.status === 'Completed' || medicine.status === 'Inactive') {
      return medicine.status;
    }
    if (medicine.endDate) {
      const endDate = new Date(medicine.endDate);
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      if (endDate < today) {
        return 'Completed';
      }
    }
    return medicine.status;
  };

  const displayStatus = getDisplayStatus();

  const handleTrack = async (status) => {
    try {
      await trackingAPI.track({
        medicineId: medicine._id,
        date: new Date().toISOString(),
        takenStatus: status,
      });
      alert(`Marked as ${status}!`);
      setShowTracking(false);
      if (onRefresh) onRefresh();
    } catch (error) {
      alert('Failed to record tracking');
    }
  };

  const getTimingEmoji = (timing) => {
    const emojis = {
      Morning: '🌅',
      Afternoon: '☀️',
      Night: '🌙',
      'Morning & Night': '🌅🌙',
      'Three Times': '⏰⏰⏰',
    };
    return emojis[timing] || '⏰';
  };

  const getFrequencyEmoji = (frequency) => {
    const emojis = {
      Daily: '📅',
      'Alternate Days': '📆',
      Weekly: '📊',
    };
    return emojis[frequency] || '📅';
  };

  return (
    <div className={`medicine-card ${displayStatus === 'Completed' ? 'medicine-card--completed' : ''}`}>
      <div className="card-header">
        <h3>{medicine.medicineName}</h3>
        <span className={`status-badge status-${displayStatus.toLowerCase()}`}>
          {displayStatus}
        </span>
      </div>

      <div className="card-details">
        <div className="detail-row">
          <span className="label">💊 Dosage:</span>
          <span className="value">{medicine.dosage}</span>
        </div>
        <div className="detail-row">
          <span className="label">{getTimingEmoji(medicine.timing)} Timing:</span>
          <span className="value">{medicine.timing}</span>
        </div>
        <div className="detail-row">
          <span className="label">{getFrequencyEmoji(medicine.frequency)} Frequency:</span>
          <span className="value">{medicine.frequency}</span>
        </div>
        {medicine.endDate && (
          <div className="detail-row">
            <span className="label">📆 End Date:</span>
            <span className="value">{new Date(medicine.endDate).toLocaleDateString()}</span>
          </div>
        )}
        {medicine.notes && (
          <div className="detail-row">
            <span className="label">📝 Notes:</span>
            <span className="value">{medicine.notes}</span>
          </div>
        )}
      </div>

      <div className="card-actions">
        <Link to={`/edit-medicine/${medicine._id}`} className="btn btn-small btn-info">
          ✏️ Edit
        </Link>
        {displayStatus === 'Active' && (
          <button onClick={() => setShowTracking(!showTracking)} className="btn btn-small btn-success">
            ✅ Track
          </button>
        )}
        <button onClick={onDelete} className="btn btn-small btn-danger">
          🗑️ Delete
        </button>
      </div>

      {showTracking && displayStatus === 'Active' && (
        <div className="tracking-options">
          <button onClick={() => handleTrack('Taken')} className="track-btn taken">
            Taken
          </button>
          <button onClick={() => handleTrack('Missed')} className="track-btn missed">
            Missed
          </button>
          <button onClick={() => handleTrack('Skipped')} className="track-btn skipped">
            Skipped
          </button>
        </div>
      )}
    </div>
  );
};

export default MedicineCard;

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { medicineAPI } from '../services/api';
import '../styles/medicine-form.css';

const MedicineForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    medicineName: '',
    dosage: '',
    timing: 'Morning',
    frequency: 'Daily',
    startDate: '',
    endDate: '',
    notes: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditing) {
      fetchMedicine();
    }
  }, [id]);

  const fetchMedicine = async () => {
    try {
      const res = await medicineAPI.getById(id);
      const data = res.data;
      setFormData({
        ...data,
        startDate: data.startDate.split('T')[0],
        endDate: data.endDate ? data.endDate.split('T')[0] : '',
      });
    } catch (err) {
      setError('Failed to fetch medicine');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.medicineName || !formData.dosage || !formData.startDate) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        await medicineAPI.update(id, formData);
        alert('Medicine updated successfully!');
      } else {
        await medicineAPI.create(formData);
        alert('Medicine added successfully!');
      }
      navigate('/medicines');
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-box">
        <h2>{isEditing ? 'Edit Medicine' : 'Add New Medicine'}</h2>
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Medicine Name *</label>
            <input
              type="text"
              name="medicineName"
              value={formData.medicineName}
              onChange={handleChange}
              placeholder="e.g., Aspirin"
              required
            />
          </div>

          <div className="form-group">
            <label>Dosage *</label>
            <input
              type="text"
              name="dosage"
              value={formData.dosage}
              onChange={handleChange}
              placeholder="e.g., 500mg"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Timing *</label>
              <select name="timing" value={formData.timing} onChange={handleChange} required>
                <option>Morning</option>
                <option>Afternoon</option>
                <option>Night</option>
                <option>Morning & Night</option>
                <option>Three Times</option>
              </select>
            </div>

            <div className="form-group">
              <label>Frequency *</label>
              <select name="frequency" value={formData.frequency} onChange={handleChange} required>
                <option>Daily</option>
                <option>Alternate Days</option>
                <option>Weekly</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Date *</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>End Date (Optional)</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Notes (Optional)</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Additional notes or instructions"
              rows="4"
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? (isEditing ? 'Updating...' : 'Adding...') : isEditing ? 'Update Medicine' : 'Add Medicine'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default MedicineForm;

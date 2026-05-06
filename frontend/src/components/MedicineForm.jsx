import { useState, useEffect } from 'react'

const MedicineForm = ({ onAddMedicine, editingMedicine, setEditingMedicine }) => {
  const [formData, setFormData] = useState({
    medicineName: '',
    dosage: '',
    frequency: 'Once daily',
    reason: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: '',
    reminderTime: '09:00',
    isActive: true,
    notes: ''
  })

  useEffect(() => {
    if (editingMedicine) {
      setFormData({
        ...editingMedicine,
        startDate: editingMedicine.startDate.split('T')[0],
        endDate: editingMedicine.endDate ? editingMedicine.endDate.split('T')[0] : ''
      })
    }
  }, [editingMedicine])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.medicineName || !formData.dosage || !formData.reason) {
      alert('Please fill in medicine name, dosage, and reason')
      return
    }
    onAddMedicine(formData)
    setFormData({
      medicineName: '',
      dosage: '',
      frequency: 'Once daily',
      reason: '',
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      reminderTime: '09:00',
      isActive: true,
      notes: ''
    })
  }

  return (
    <form className="medicine-form" onSubmit={handleSubmit}>
      <h2>{editingMedicine ? 'Edit Medicine' : 'Add a Medicine'}</h2>
      
      <div className="form-group">
        <label>Medicine Name *</label>
        <input
          type="text"
          name="medicineName"
          value={formData.medicineName}
          onChange={handleChange}
          placeholder="e.g., Aspirin"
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
        />
      </div>

      <div className="form-group">
        <label>Frequency *</label>
        <select name="frequency" value={formData.frequency} onChange={handleChange}>
          <option>Once daily</option>
          <option>Twice daily</option>
          <option>Three times daily</option>
          <option>Every 4 hours</option>
          <option>Every 6 hours</option>
          <option>Every 8 hours</option>
          <option>As needed</option>
        </select>
      </div>

      <div className="form-group">
        <label>Reason for Taking *</label>
        <input
          type="text"
          name="reason"
          value={formData.reason}
          onChange={handleChange}
          placeholder="e.g., Headache relief"
        />
      </div>

      <div className="form-group">
        <label>Start Date *</label>
        <input
          type="date"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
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

      <div className="form-group">
        <label>Reminder Time</label>
        <input
          type="time"
          name="reminderTime"
          value={formData.reminderTime}
          onChange={handleChange}
        />
      </div>

      <div className="form-group checkbox">
        <input
          type="checkbox"
          name="isActive"
          checked={formData.isActive}
          onChange={handleChange}
          id="isActive"
        />
        <label htmlFor="isActive">Active Medicine</label>
      </div>

      <div className="form-group">
        <label>Notes (Optional)</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Any additional notes..."
          rows="3"
        />
      </div>

      <button type="submit" className="btn-submit">
        {editingMedicine ? 'Update Medicine' : 'Add Medicine'}
      </button>
    </form>
  )
}

export default MedicineForm

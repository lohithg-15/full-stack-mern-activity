const MedicineList = ({ medicines, onDelete, onEdit }) => {
  const getStatusBadge = (isActive) => {
    return isActive ? '💊 Active' : '⏸️ Inactive'
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString()
  }

  if (medicines.length === 0) {
    return <div className="empty-state">No medicines found. Add your first medicine!</div>
  }

  return (
    <div className="medicine-list">
      {medicines.map(medicine => (
        <div key={medicine._id} className="medicine-card">
          <div className="medicine-header">
            <h3>{medicine.medicineName}</h3>
            <span className="status-badge">{getStatusBadge(medicine.isActive)}</span>
          </div>
          
          <div className="medicine-meta">
            <span className="dosage">💉 {medicine.dosage}</span>
            <span className="frequency">⏰ {medicine.frequency}</span>
          </div>

          <p className="medicine-reason">
            <strong>Reason:</strong> {medicine.reason}
          </p>

          <div className="medicine-dates">
            <span>📅 Started: {formatDate(medicine.startDate)}</span>
            {medicine.endDate && (
              <span> | Ends: {formatDate(medicine.endDate)}</span>
            )}
          </div>

          <div className="medicine-reminder">
            <span>🔔 Reminder: {medicine.reminderTime}</span>
          </div>

          {medicine.notes && (
            <p className="medicine-notes"><strong>Notes:</strong> {medicine.notes}</p>
          )}

          <div className="medicine-actions">
            <button className="btn-edit" onClick={() => onEdit(medicine)}>
              Edit
            </button>
            <button className="btn-delete" onClick={() => onDelete(medicine._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default MedicineList

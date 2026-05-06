import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { medicineAPI } from '../services/api';
import MedicineCard from '../components/MedicineCard';
import '../styles/medicine-list.css';

const MedicineList = () => {
  const [medicines, setMedicines] = useState([]);
  const [filteredMedicines, setFilteredMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterTiming, setFilterTiming] = useState('All');

  useEffect(() => {
    fetchMedicines();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [medicines, searchQuery, filterStatus, filterTiming]);

  const fetchMedicines = async () => {
    try {
      setLoading(true);
      const res = await medicineAPI.getAll();
      setMedicines(res.data);
    } catch (error) {
      console.error('Error fetching medicines:', error);
      alert('Failed to load medicines');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = medicines;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter((med) =>
        med.medicineName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Status filter
    if (filterStatus !== 'All') {
      filtered = filtered.filter((med) => med.status === filterStatus);
    }

    // Timing filter
    if (filterTiming !== 'All') {
      filtered = filtered.filter((med) => med.timing === filterTiming);
    }

    setFilteredMedicines(filtered);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this medicine?')) {
      try {
        await medicineAPI.delete(id);
        setMedicines((prev) => prev.filter((med) => med._id !== id));
        alert('Medicine deleted successfully!');
      } catch (error) {
        alert('Failed to delete medicine');
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading medicines...</div>;
  }

  return (
    <div className="medicine-list-container">
      <div className="list-header">
        <h1>My Medicines 💊</h1>
        <Link to="/add-medicine" className="btn btn-primary">
          + Add New Medicine
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Search medicine by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
            <option>Completed</option>
          </select>

          <select value={filterTiming} onChange={(e) => setFilterTiming(e.target.value)}>
            <option>All Timing</option>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Night</option>
            <option>Morning & Night</option>
            <option>Three Times</option>
          </select>
        </div>
      </div>

      {/* Medicines Grid */}
      {filteredMedicines.length === 0 ? (
        <div className="no-data">
          <p>No medicines found. {medicines.length === 0 ? 'Add your first medicine!' : 'Try adjusting your filters.'}</p>
        </div>
      ) : (
        <div className="medicines-grid">
          {filteredMedicines.map((medicine) => (
            <MedicineCard
              key={medicine._id}
              medicine={medicine}
              onRefresh={fetchMedicines}
              onDelete={() => handleDelete(medicine._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MedicineList;

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { medicineAPI, trackingAPI } from '../services/api';
import MedicineCard from '../components/MedicineCard';
import '../styles/dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [medicines, setMedicines] = useState([]);
  const [todayTracking, setTodayTracking] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalMedicines: 0,
    activeMedicines: 0,
    todayTaken: 0,
    todayMissed: 0,
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Helper: compute real status based on endDate
  const getRealStatus = (medicine) => {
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

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch medicines
      const medicinesRes = await medicineAPI.getAll();
      setMedicines(medicinesRes.data);

      // Fetch today's tracking
      const trackingRes = await trackingAPI.getToday();
      setTodayTracking(trackingRes.data);

      // Calculate stats using real status
      const total = medicinesRes.data.length;
      const active = medicinesRes.data.filter((m) => getRealStatus(m) === 'Active').length;
      const completed = medicinesRes.data.filter((m) => getRealStatus(m) === 'Completed').length;
      const taken = trackingRes.data.filter((t) => t.takenStatus === 'Taken').length;
      const missed = trackingRes.data.filter((t) => t.takenStatus === 'Missed').length;

      setStats({
        totalMedicines: total,
        activeMedicines: active,
        completedMedicines: completed,
        todayTaken: taken,
        todayMissed: missed,
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome, {user?.name || 'User'}! 👋</h1>
        <p>Here's your medicine overview for today</p>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>{stats.totalMedicines}</h3>
          <p>Total Medicines</p>
          <span className="stat-icon">💊</span>
        </div>
        <div className="stat-card">
          <h3>{stats.activeMedicines}</h3>
          <p>Active Medicines</p>
          <span className="stat-icon">✅</span>
        </div>
        <div className="stat-card">
          <h3>{stats.todayTaken}</h3>
          <p>Taken Today</p>
          <span className="stat-icon">🎯</span>
        </div>
        <div className="stat-card">
          <h3>{stats.todayMissed}</h3>
          <p>Missed Today</p>
          <span className="stat-icon">⚠️</span>
        </div>
      </div>

      {/* Today's Medicines */}
      <div className="dashboard-section">
        <h2>Today's Medicines 📋</h2>
        {medicines.length === 0 ? (
          <p className="no-data">No medicines found. Add your first medicine!</p>
        ) : (
          <div className="medicines-grid">
            {medicines.map((medicine) => (
              <MedicineCard key={medicine._id} medicine={medicine} onRefresh={fetchDashboardData} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

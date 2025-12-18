// App.js - Main component

import React, { useState, useEffect } from 'react';
import './App.css';
import EquipmentTable from './components/EquipmentTable';
import EquipmentForm from './components/EquipmentForm';
import { getAllEquipment, createEquipment, updateEquipment, deleteEquipment } from './services/api';

function App() {
  // State
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingEquipment, setEditingEquipment] = useState(null);

  // Filter and sort state
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [sortField, setSortField] = useState('created_at');
  const [sortDirection, setSortDirection] = useState('desc');

  // Fetch equipment on mount
  useEffect(() => {
    fetchEquipment();
  }, []);

  // Fetch all equipment
  const fetchEquipment = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllEquipment();
      setEquipment(data);
    } catch (err) {
      setError('Failed to load equipment. Make sure the backend server is running!');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Filter and sort
  const getFilteredAndSortedEquipment = () => {
    let filtered = [...equipment];

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(item => item.name.toLowerCase().includes(term));
    }

    // Type filter
    if (filterType) {
      filtered = filtered.filter(item => item.type === filterType);
    }

    // Status filter
    if (filterStatus) {
      filtered = filtered.filter(item => item.status === filterStatus);
    }

    // Sorting
    filtered.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (sortField === 'last_cleaned_date' || sortField === 'created_at') {
        aVal = aVal ? new Date(aVal) : new Date(0);
        bVal = bVal ? new Date(bVal) : new Date(0);
      } else {
        aVal = aVal?.toLowerCase() || '';
        bVal = bVal?.toLowerCase() || '';
      }

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  };

  // Handle sort
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Handle form submit
  const handleSubmit = async (formData) => {
    try {
      setError(null);
      if (editingEquipment) {
        await updateEquipment(editingEquipment.id, formData);
      } else {
        await createEquipment(formData);
      }
      await fetchEquipment();
      handleCloseForm();
    } catch (err) {
      setError(err.message || 'Failed to save equipment');
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this equipment?')) {
      try {
        setError(null);
        await deleteEquipment(id);
        await fetchEquipment();
      } catch (err) {
        setError('Failed to delete equipment');
      }
    }
  };

  // Open form for edit
  const handleEdit = (item) => {
    setEditingEquipment(item);
    setShowForm(true);
  };

  // Open form for new
  const handleAddNew = () => {
    setEditingEquipment(null);
    setShowForm(true);
  };

  // Close form
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingEquipment(null);
  };

  // Clear filters
  const handleClearFilters = () => {
    setSearchTerm('');
    setFilterType('');
    setFilterStatus('');
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1> Equipment Tracker</h1>
        <p>Manage your equipment inventory</p>
      </header>

      <main className="app-main">
        {/* Error message */}
        {error && (
          <div className="error-banner">
            {error}
            <button onClick={() => setError(null)}>×</button>
          </div>
        )}

        {/* Add button or form */}
        {showForm ? (
          <EquipmentForm
            equipment={editingEquipment}
            onSubmit={handleSubmit}
            onCancel={handleCloseForm}
          />
        ) : (
          <div className="add-button-container">
            <button className="btn btn-primary" onClick={handleAddNew}>
              + Add New Equipment
            </button>
          </div>
        )}

        {/* Search and filters */}
        <div className="filters-container">
          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Search by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="">All Types</option>
              <option value="Machine">Machine</option>
              <option value="Vessel">Vessel</option>
              <option value="Tank">Tank</option>
              <option value="Mixer">Mixer</option>
            </select>

            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Under Maintenance">Under Maintenance</option>
            </select>

            {(searchTerm || filterType || filterStatus) && (
              <button className="btn btn-secondary" onClick={handleClearFilters}>
                Clear Filters
              </button>
            )}
          </div>
        </div>

        {/* Results count */}
        <div className="results-count">
          Showing {getFilteredAndSortedEquipment().length} of {equipment.length} items
        </div>

        {/* Equipment table */}
        <EquipmentTable
          equipment={getFilteredAndSortedEquipment()}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={loading}
          sortField={sortField}
          sortDirection={sortDirection}
          onSort={handleSort}
        />
      </main>

      <footer className="app-footer">
        <p>Equipment Tracker - Built with React, Node.js, Express & PostgreSQL</p>
      </footer>
    </div>
  );
}

export default App;

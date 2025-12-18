// EquipmentTable.js - Table component with sorting

import React from 'react';

const EquipmentTable = ({ equipment, onEdit, onDelete, loading, sortField, sortDirection, onSort }) => {
    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString();
    };

    // Get status class for badge
    const getStatusClass = (status) => {
        switch (status) {
            case 'Active': return 'status-active';
            case 'Inactive': return 'status-inactive';
            case 'Under Maintenance': return 'status-maintenance';
            default: return '';
        }
    };

    // Get sort indicator
    const getSortIndicator = (field) => {
        if (sortField !== field) return ' ↕';
        return sortDirection === 'asc' ? ' ↑' : ' ↓';
    };

    // Sortable header
    const SortableHeader = ({ field, children }) => (
        <th className="sortable-header" onClick={() => onSort(field)}>
            {children}
            <span className="sort-indicator">{getSortIndicator(field)}</span>
        </th>
    );

    if (loading) {
        return <div className="loading">Loading equipment...</div>;
    }

    if (equipment.length === 0) {
        return (
            <div className="empty-state">
                <p>No equipment found. Try adjusting your filters or add new equipment!</p>
            </div>
        );
    }

    return (
        <div className="table-container">
            <table className="equipment-table">
                <thead>
                    <tr>
                        <SortableHeader field="name">Name</SortableHeader>
                        <SortableHeader field="type">Type</SortableHeader>
                        <SortableHeader field="status">Status</SortableHeader>
                        <SortableHeader field="last_cleaned_date">Last Cleaned</SortableHeader>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {equipment.map((item) => (
                        <tr key={item.id}>
                            <td data-label="Name">{item.name}</td>
                            <td data-label="Type">
                                <span className="type-badge">{item.type}</span>
                            </td>
                            <td data-label="Status">
                                <span className={`status-badge ${getStatusClass(item.status)}`}>
                                    {item.status}
                                </span>
                            </td>
                            <td data-label="Last Cleaned">{formatDate(item.last_cleaned_date)}</td>
                            <td className="actions" data-label="Actions">
                                <button className="btn btn-edit" onClick={() => onEdit(item)}>
                                    Edit
                                </button>
                                <button className="btn btn-delete" onClick={() => onDelete(item.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default EquipmentTable;

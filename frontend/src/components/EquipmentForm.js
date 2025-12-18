// EquipmentForm.js - Form for adding/editing equipment

import React, { useState, useEffect } from 'react';

const EQUIPMENT_TYPES = ['Machine', 'Vessel', 'Tank', 'Mixer'];
const EQUIPMENT_STATUSES = ['Active', 'Inactive', 'Under Maintenance'];

const EquipmentForm = ({ equipment, onSubmit, onCancel }) => {
    // Form state
    const [formData, setFormData] = useState({
        name: '',
        type: 'Machine',
        status: 'Active',
        last_cleaned_date: '',
    });
    const [errors, setErrors] = useState({});

    // Update form when editing
    useEffect(() => {
        if (equipment) {
            setFormData({
                name: equipment.name || '',
                type: equipment.type || 'Machine',
                status: equipment.status || 'Active',
                last_cleaned_date: equipment.last_cleaned_date
                    ? equipment.last_cleaned_date.split('T')[0]
                    : '',
            });
        }
    }, [equipment]);

    // Handle input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    // Validate form
    const validate = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }
        if (!formData.type) {
            newErrors.type = 'Type is required';
        }
        if (!formData.status) {
            newErrors.status = 'Status is required';
        }

        // Check date is not in future
        if (formData.last_cleaned_date) {
            // Parse selected date parts (YYYY-MM-DD format from input)
            const [year, month, day] = formData.last_cleaned_date.split('-').map(Number);
            const selectedDate = new Date(year, month - 1, day); // month is 0-indexed

            // Get today's date in local timezone
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate > today) {
                newErrors.last_cleaned_date = 'Last cleaned date cannot be greater than current date';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Handle submit
    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            onSubmit(formData);
        }
    };

    return (
        <div className="form-container">
            <h2>{equipment ? 'Edit Equipment' : 'Add New Equipment'}</h2>
            <form onSubmit={handleSubmit}>
                {/* Name */}
                <div className="form-group">
                    <label htmlFor="name">Name *</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter equipment name"
                        className={errors.name ? 'error' : ''}
                    />
                    {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                {/* Type */}
                <div className="form-group">
                    <label htmlFor="type">Type *</label>
                    <select
                        id="type"
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        className={errors.type ? 'error' : ''}
                    >
                        {EQUIPMENT_TYPES.map(type => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>
                    {errors.type && <span className="error-text">{errors.type}</span>}
                </div>

                {/* Status */}
                <div className="form-group">
                    <label htmlFor="status">Status *</label>
                    <select
                        id="status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className={errors.status ? 'error' : ''}
                    >
                        {EQUIPMENT_STATUSES.map(status => (
                            <option key={status} value={status}>{status}</option>
                        ))}
                    </select>
                    {errors.status && <span className="error-text">{errors.status}</span>}
                </div>

                {/* Last Cleaned Date */}
                <div className="form-group">
                    <label htmlFor="last_cleaned_date">Last Cleaned Date</label>
                    <input
                        type="date"
                        id="last_cleaned_date"
                        name="last_cleaned_date"
                        value={formData.last_cleaned_date}
                        onChange={handleChange}
                        max={new Date().toISOString().split('T')[0]}
                        className={errors.last_cleaned_date ? 'error' : ''}
                    />
                    {errors.last_cleaned_date && <span className="error-text">{errors.last_cleaned_date}</span>}
                </div>

                {/* Buttons */}
                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">
                        {equipment ? 'Update' : 'Add'} Equipment
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={onCancel}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EquipmentForm;

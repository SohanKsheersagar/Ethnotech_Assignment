// api.js - API service for backend calls

const API_BASE_URL = 'http://localhost:5001/api';

// Handle response
const handleResponse = async (response) => {
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Something went wrong');
    }
    return response.json();
};

// Get all equipment
export const getAllEquipment = async () => {
    const response = await fetch(`${API_BASE_URL}/equipment`);
    return handleResponse(response);
};

// Get single equipment
export const getEquipmentById = async (id) => {
    const response = await fetch(`${API_BASE_URL}/equipment/${id}`);
    return handleResponse(response);
};

// Create equipment
export const createEquipment = async (data) => {
    const response = await fetch(`${API_BASE_URL}/equipment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return handleResponse(response);
};

// Update equipment
export const updateEquipment = async (id, data) => {
    const response = await fetch(`${API_BASE_URL}/equipment/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    return handleResponse(response);
};

// Delete equipment
export const deleteEquipment = async (id) => {
    const response = await fetch(`${API_BASE_URL}/equipment/${id}`, {
        method: 'DELETE',
    });
    return handleResponse(response);
};

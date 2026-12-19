
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { STATUS_OPTIONS } from '../data/statuses';

import {
    addShipment,
    getShipmentById,
    updateShipment
} from '../services/ShipmentService';

import type { ShipmentInput } from '../types/Shipment';

const ShipmentFormComponent: React.FC = () => {

    const [formData, setFormData] = useState<ShipmentInput>({
        senderName: '',
        receiverName: '',
        destination: '',
        status: 'PENDING',
    });

    const [errorMessage, setErrorMessage] = useState('');

    const navigate = useNavigate();

    const { id } = useParams<{ id: string }>();

useEffect(() => {
    if (id) {
        const fetchShipment = async () => {
            try {
                const shipment = await getShipmentById(id);

                setFormData({
                    senderName: shipment.senderName,
                    receiverName: shipment.receiverName,
                    destination: shipment.destination,
                    status: shipment.status,
                });
            } catch (error) {
                console.error('Failed to load shipment:', error);
                setErrorMessage('Could not load the shipment.');
            }
        };

        fetchShipment();
    }
}, [id]);

    // Handle input changes
    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrorMessage('');
    };

    // Handle form submission

const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
) => {
    event.preventDefault();

    if (
        !formData.senderName.trim() ||
        !formData.receiverName.trim() ||
        !formData.destination.trim()
    ) {
        setErrorMessage('All fields are required!');
        return;
    }

    try {
        if (id) {
            await updateShipment(id, formData);
        } else {
            await addShipment(formData);
        }

        navigate('/');
    } catch (error) {
        console.error('Failed to save shipment:', error);
        setErrorMessage(
            'An error occurred while saving the shipment.'
        );
    }
};


    return (
        <div className="card shadow-sm">

            <div className="card-header bg-primary text-white">
<h4 className="mb-0">
    {id ? 'Update Shipment' : 'Add Shipment'}
</h4>            </div>

            <div className="card-body">

                {errorMessage && (
                    <div className="alert alert-danger">
                        {errorMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    {/* Sender Name */}
                    <div className="mb-3">
                        <label className="form-label">
                            Sender Name
                        </label>

                        <input
                            type="text"
                            name="senderName"
                            className="form-control"
                            placeholder="Enter sender name"
                            value={formData.senderName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Receiver Name */}
                    <div className="mb-3">
                        <label className="form-label">
                            Receiver Name
                        </label>

                        <input
                            type="text"
                            name="receiverName"
                            className="form-control"
                            placeholder="Enter receiver name"
                            value={formData.receiverName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Destination */}
                    <div className="mb-3">
                        <label className="form-label">
                            Destination
                        </label>

                        <input
                            type="text"
                            name="destination"
                            className="form-control"
                            placeholder="Enter destination"
                            value={formData.destination}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Status */}
                    <div className="mb-3">
                        <label className="form-label">
                            Status
                        </label>

                        <select
                            name="status"
                            className="form-select"
                            value={formData.status}
                            onChange={handleChange}
                        >
                            {STATUS_OPTIONS.map((status) => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Submit Button */}
                    <button type="submit" className="btn btn-primary me-2">
    {id ? 'Update Shipment' : 'Add Shipment'}
</button>

<button
    type="button"
    className="btn btn-secondary"
    onClick={() => navigate('/')}
>
    Cancel
</button>

                </form>

            </div>
        </div>
    );
};

export default ShipmentFormComponent;

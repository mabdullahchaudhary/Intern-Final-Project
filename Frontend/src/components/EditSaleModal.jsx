import React, { useState, useEffect } from 'react';
import { X } from '@phosphor-icons/react';
import api from '../services/api';

export default function EditSaleModal({ isOpen, onClose, saleData, onSaleUpdated }) {
  const [cart, setCart] = useState([]);
  const [salesperson, setSalesperson] = useState(saleData?.salesperson || '');

  useEffect(() => {
    if (saleData) {
      setCart(saleData.details.map(d => ({
        product: { id: d.product, name: d.product_name },
        quantity: d.quantity,
        price: d.retail_price,
        discount: d.discount,
        amount: (d.retail_price * d.quantity) - (d.retail_price * d.quantity * (d.discount / 100))
      })));
    }
  }, [saleData]);

  const handleUpdate = async () => {
    try {
      await api.put(`sales/${saleData.id}/`, {
        salesperson: salesperson,
        details: cart,
        is_edited: true 
      });
      onSaleUpdated();
      onClose();
    } catch (error) {
      alert("Error updating record!");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg w-2/3 max-h-[80vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Edit Sale #{saleData.id}</h2>
        
        {/* Yahan Edit fields honge... abhi basic structure hai */}
        <p>Edit Salesperson ID: </p>
        <input 
          value={salesperson} 
          onChange={(e) => setSalesperson(e.target.value)}
          className="border p-2 mb-4 w-full"
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="bg-gray-300 px-4 py-2 rounded">Cancel</button>
          <button onClick={handleUpdate} className="bg-blue-600 text-white px-4 py-2 rounded">Save Changes</button>
        </div>
      </div>
    </div>
  );
}
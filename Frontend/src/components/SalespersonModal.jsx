import React, { useState } from "react";
import { X } from "@phosphor-icons/react";
import api from "../services/api";

export default function SalespersonModal({
  isOpen,
  onClose,
  onSalespersonAdded,
}) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // POST request to Django API
      const response = await api.post("salespersons/", { name, code });
      onSalespersonAdded(response.data); // Update the dropdown instantly

      // Reset form and close modal
      setName("");
      setCode("");
      onClose();
    } catch (error) {
      console.error("Error saving salesperson:", error);
      if (error.response && error.response.data) {
        alert("Django Error: " + JSON.stringify(error.response.data));
      } else {
        alert(
          "Failed to connect to the server. Is your Django server running?",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition"
        >
          <X size={24} />
        </button>

        <h2 className="text-xl font-bold text-gray-800 mb-6">
          Add New Salesperson
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
              placeholder="e.g. John Doe"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-1">
              Unique Code
            </label>
            <input
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
              placeholder="e.g. SP-001"
            />
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 transition disabled:bg-blue-400"
            >
              {isSubmitting ? "Saving..." : "Save Salesperson"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

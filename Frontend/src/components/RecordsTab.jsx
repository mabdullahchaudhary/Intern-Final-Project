import React, { useState, useEffect } from "react";
import api from "../services/api";

// Naya prop 'onEditRecord' add kiya gaya hai
export default function RecordsTab({ onEditRecord }) {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchRecords = async () => {
    try {
      const response = await api.get("sales/");
      setRecords(response.data);
    } catch (error) {
      console.error("Error fetching records:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const filteredRecords = records.filter((sale) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      (sale.salesperson_name &&
        sale.salesperson_name.toLowerCase().includes(searchLower)) ||
      sale.id.toString().includes(searchLower)
    );
  });

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header and Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            Saved Sales Records
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            View and manage your recent transactions.
          </p>
        </div>
        <div className="w-full md:w-96 relative">
          <input
            type="text"
            placeholder="Search by Name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-pulse flex space-x-2 items-center">
            <div className="h-2.5 w-2.5 bg-blue-500 rounded-full"></div>
            <div className="h-2.5 w-2.5 bg-blue-500 rounded-full"></div>
            <div className="h-2.5 w-2.5 bg-blue-500 rounded-full"></div>
            <span className="text-gray-500 text-sm font-medium ml-2">
              Loading records...
            </span>
          </div>
        </div>
      ) : filteredRecords.length === 0 ? (
        <div className="text-center py-16 bg-gray-50 rounded-xl border border-dashed border-gray-300">
          <p className="text-gray-500 font-medium text-lg">No records found.</p>
          <p className="text-gray-400 text-sm mt-1">
            Try adjusting your search term.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredRecords.map((sale) => (
            <div
              key={sale.id}
              className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden"
            >
              {/* Card Header Section */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-5 bg-gray-50/50 border-b border-gray-100 gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-bold text-gray-900">
                      Sale #{sale.id}
                    </h3>
                    {sale.is_edited && (
                      <span className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 text-xs font-semibold rounded-full">
                        Edited: {new Date(sale.updated_at).toLocaleString()}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">
                    Salesperson:{" "}
                    <span className="font-semibold text-gray-900">
                      {sale.salesperson_name}
                    </span>
                  </p>
                  <p className="text-xs text-gray-500 font-medium flex items-center gap-1.5">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    {new Date(sale.sale_date).toLocaleString()}
                  </p>
                </div>

                <div className="flex flex-row md:flex-col items-center md:items-end justify-between w-full md:w-auto gap-4">
                  <div className="text-left md:text-right">
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-0.5">
                      Total Amount
                    </p>
                    <p className="text-2xl font-extrabold text-blue-600">
                      {parseFloat(sale.total).toFixed(2)}
                    </p>
                  </div>
                  <button
                    // YAHAN CHANGE AYA HAI: onEditRecord ko call kar rahe hain
                    onClick={() => onEditRecord(sale)}
                    className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 hover:text-blue-600 hover:border-blue-300 focus:outline-none focus:ring-4 focus:ring-blue-50 transition-all duration-200"
                  >
                    Edit / Return
                  </button>
                </div>
              </div>

              {/* Items Table Section */}
              <div className="p-5">
                <div className="overflow-x-auto rounded-lg border border-gray-200">
                  <table className="w-full text-sm text-left whitespace-nowrap">
                    <thead className="bg-gray-50 text-gray-600 text-xs uppercase font-semibold tracking-wider">
                      <tr>
                        <th className="px-4 py-3">Product</th>
                        <th className="px-4 py-3 text-center">Qty</th>
                        <th className="px-4 py-3 text-right">Price</th>
                        <th className="px-4 py-3 text-right">Discount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {sale.details.map((detail) => (
                        <tr
                          key={detail.id}
                          className="hover:bg-gray-50/50 transition-colors duration-150"
                        >
                          <td className="px-4 py-3 font-medium text-gray-900">
                            {detail.product_name}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs font-semibold">
                              {detail.quantity}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right text-gray-700">
                            {parseFloat(detail.retail_price).toFixed(2)}
                          </td>
                          <td className="px-4 py-3 text-right">
                            {parseFloat(detail.discount) > 0 ? (
                              <span className="text-red-600 font-medium bg-red-50 px-2 py-1 rounded text-xs">
                                {parseFloat(detail.discount)}%
                              </span>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

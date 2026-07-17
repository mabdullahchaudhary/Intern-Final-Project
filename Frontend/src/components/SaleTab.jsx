import React, { useState, useEffect, useRef } from "react";
import Select from "react-select"; // Added for searchable Salesperson dropdown
import api from "../services/api";
import SalespersonModal from "./SalespersonModal";
import ProductModal from "./ProductModal";

export default function SaleTab({ currentTime, setIsTimeFrozen }) {
  // Salesperson States
  const [salespersons, setSalespersons] = useState([]);
  const [selectedSalesperson, setSelectedSalesperson] = useState(null);
  const [isSalespersonModalOpen, setIsSalespersonModalOpen] = useState(false);

  // Product Search & Cart States
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [highlightedIndex, setHighlightedIndex] = useState(-1); // For keyboard navigation
  const [cart, setCart] = useState([]);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Fetch salespersons on load
  useEffect(() => {
    const fetchSalespersons = async () => {
      try {
        const response = await api.get("salespersons/");
        const formattedOptions = response.data.map((sp) => ({
          value: sp.id,
          label: `${sp.name} (${sp.code})`,
        }));
        setSalespersons(formattedOptions);
      } catch (error) {
        console.error("Error fetching salespersons:", error);
      }
    };
    fetchSalespersons();
  }, []);

  // AutoComplete Search Logic
  useEffect(() => {
    const searchProducts = async () => {
      if (searchTerm.trim().length < 1) {
        setSearchResults([]);
        setHighlightedIndex(-1);
        return;
      }
      try {
        const response = await api.get(`products/?search=${searchTerm}`);
        setSearchResults(response.data);
      } catch (error) {
        console.error("Error searching products:", error);
      }
    };
    const delayDebounceFn = setTimeout(() => {
      searchProducts();
    }, 200);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  const handleProductAdded = (newProduct) => {
    setSearchTerm(newProduct.code);
    handleSelectProduct(newProduct);
  };

  const handleKeyDown = (e) => {
    if (searchResults.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < searchResults.length - 1 ? prev + 1 : prev,
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (highlightedIndex >= 0) {
          handleSelectProduct(searchResults[highlightedIndex]);
        } else {
          handleSelectProduct(searchResults[0]);
        }
      }
    }
  };

  // Smart Cart Logic
  const handleSelectProduct = (product) => {
    const existingItem = cart.find((item) => item.product.id === product.id);

    if (existingItem) {
      setCart(
        cart.map((item) => {
          if (item.product.id === product.id) {
            const newQuantity = item.quantity + 1;
            const baseTotal = item.price * newQuantity;
            const discountAmount = baseTotal * (item.discount / 100); // Percentage Math
            return {
              ...item,
              quantity: newQuantity,
              amount: baseTotal - discountAmount,
            };
          }
          return item;
        }),
      );
    } else {
      setCart([
        ...cart,
        {
          product: product,
          quantity: 1,
          discount: 0,
          price: parseFloat(product.retail_price),
          amount: parseFloat(product.retail_price),
        },
      ]);
    }

    setSearchTerm("");
    setSearchResults([]);
    setHighlightedIndex(-1);
  };

  const handleUpdateItem = (productId, field, value) => {
    setCart(
      cart.map((item) => {
        if (item.product.id === productId) {
          // Prevent empty string from breaking math
          const newValue = parseFloat(value) || 0;

          let newQuantity = item.quantity;
          let newDiscount = item.discount;

          if (field === "quantity") newQuantity = newValue;
          if (field === "discount") newDiscount = newValue;

          // PERCENTAGE MATH EXACTLY LIKE THE PRD SCREENSHOT
          const baseTotal = item.price * newQuantity;
          const discountAmount = baseTotal * (newDiscount / 100);
          const newAmount = baseTotal - discountAmount;

          return {
            ...item,
            quantity: newQuantity,
            discount: newDiscount,
            amount: newAmount > 0 ? newAmount : 0,
          };
        }
        return item;
      }),
    );
  };

  const handleRemoveItem = (productId) => {
    setCart(cart.filter((item) => item.product.id !== productId));
  };

  const netTotal = cart.reduce((total, item) => total + item.amount, 0);

  // --- SAVE LOGIC & RESUME CLOCK ---
  const handleSaveRecord = async () => {
    if (!selectedSalesperson) {
      alert("Please select a Salesperson first!");
      return;
    }
    if (cart.length === 0) {
      alert("The cart is empty!");
      return;
    }

    const payload = {
      salesperson: selectedSalesperson.value,
      total: netTotal,
      details: cart.map((item) => ({
        product: item.product.id,
        quantity: item.quantity,
        retail_price: item.price,
        discount: item.discount,
      })),
    };

    try {
      // Send to Django
      await api.post("sales/", payload);

      // Clean the boxes and cart
      setCart([]);
      setSelectedSalesperson(null);
      setSearchTerm("");

      // RESUME THE CLOCK!
      setIsTimeFrozen(false);

      alert("Record Saved Successfully!");
    } catch (error) {
      console.error("Error saving record:", error);
      alert("Failed to save record.");
    }
  };

  return (
    <div className="text-sm text-gray-700">
      {/* Top Section matching PRD Image */}
      <div className="flex justify-between items-start mb-6">
        <div className="w-1/3">
          <label className="block mb-1 font-medium">Date</label>
          <div className="flex items-center gap-2 border border-gray-300 p-2 rounded bg-gray-50">
            <span>📅</span>
            <span>{currentTime}</span>
          </div>
        </div>

        <div className="w-1/3">
          <label className="block mb-1 font-medium">Salesperson</label>
          <div className="flex gap-2">
            <div className="flex-1">
              {/* Searchable Dropdown */}
              <Select
                options={salespersons}
                value={selectedSalesperson}
                onChange={(option) => setSelectedSalesperson(option)}
                placeholder="--Select Sale Person--"
                isSearchable
              />
            </div>
            <button
              onClick={() => setIsSalespersonModalOpen(true)}
              className="bg-blue-600 text-white px-3 py-1 rounded shadow-sm hover:bg-blue-700 font-bold"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex gap-2 w-1/3 relative">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Enter Product..."
              value={searchTerm}
              onChange={(e) => {
                if (!selectedSalesperson) {
                  alert("Please select a Salesperson first!");
                  return;
                }
                setSearchTerm(e.target.value);
                setIsTimeFrozen(true);
              }}
              onKeyDown={handleKeyDown}
              className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
            />

            {/* Search Dropdown */}
            {searchResults.length > 0 && (
              <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded shadow-lg max-h-48 overflow-y-auto">
                {searchResults.map((product, index) => (
                  <li
                    key={product.id}
                    onClick={() => handleSelectProduct(product)}
                    className={`p-2 cursor-pointer border-b border-gray-100 last:border-b-0 flex justify-between ${
                      highlightedIndex === index
                        ? "bg-blue-100"
                        : "hover:bg-blue-50"
                    }`}
                  >
                    <span className="font-medium">{product.name}</span>
                    <span className="text-gray-500">Code: {product.code}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            onClick={() => {
              // ADDED STRICT CHECK HERE TOO
              if (!selectedSalesperson) {
                alert(
                  "Please select a Salesperson first before adding products!",
                );
                return;
              }
              setIsProductModalOpen(true);
            }}
            className="bg-gray-200 border border-gray-300 px-3 py-1 rounded hover:bg-gray-300 font-bold"
          >
            📋+
          </button>
        </div>
      </div>

      {/* Table Section matching PRD Exactly */}
      <div className="flex justify-between items-center mb-2">
        <div>
          Show{" "}
          <select className="border p-1">
            <option>10</option>
          </select>{" "}
          entries
        </div>
      </div>

      <div className="border border-gray-300 mb-4">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100 border-b border-gray-300 font-bold">
            <tr>
              <th className="p-2 border-r border-gray-300">Name ↕</th>
              <th className="p-2 border-r border-gray-300">Code ↕</th>
              <th className="p-2 border-r border-gray-300">Quantity ↕</th>
              <th className="p-2 border-r border-gray-300">Discount ↕</th>
              <th className="p-2 border-r border-gray-300">Price ↕</th>
              <th className="p-2 border-r border-gray-300">Amount ↕</th>
              <th className="p-2 text-center">Action ↕</th>
            </tr>
          </thead>
          <tbody>
            {cart.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  className="p-4 text-center text-gray-500 bg-gray-50"
                >
                  No data available in table
                </td>
              </tr>
            ) : (
              cart.map((item, index) => (
                <tr key={index} className="border-b border-gray-200">
                  <td className="p-2 border-r border-gray-200">
                    {item.product.name}
                  </td>
                  <td className="p-2 border-r border-gray-200">
                    {item.product.code}
                  </td>
                  <td className="p-2 border-r border-gray-200">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        handleUpdateItem(
                          item.product.id,
                          "quantity",
                          e.target.value,
                        )
                      }
                      className="w-16 p-1 border border-gray-300"
                    />
                  </td>
                  <td className="p-2 border-r border-gray-200">
                    <input
                      type="number"
                      min="0"
                      value={item.discount}
                      onChange={(e) =>
                        handleUpdateItem(
                          item.product.id,
                          "discount",
                          e.target.value,
                        )
                      }
                      className="w-16 p-1 border border-gray-300"
                    />
                  </td>
                  <td className="p-2 border-r border-gray-200">{item.price}</td>
                  <td className="p-2 border-r border-gray-200">
                    {item.amount.toFixed(2)}
                  </td>
                  <td className="p-2 text-center">
                    {/* Replaced Icon with exact PRD Delete Button */}
                    <button
                      onClick={() => handleRemoveItem(item.product.id)}
                      className="border border-black bg-white px-3 py-1 rounded text-black hover:bg-gray-100 shadow-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Net Total & Footer matching PRD */}
      <div className="flex justify-end mb-6 pr-8">
        <div className="text-right">
          <p className="font-bold text-lg">Net Total :</p>
          <p className="font-bold text-xl">{netTotal.toFixed(2)}</p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6 text-gray-600">
        <p>
          Showing {cart.length > 0 ? 1 : 0} to {cart.length} of {cart.length}{" "}
          entries
        </p>
        <div className="flex gap-2">
          <button className="text-gray-400 cursor-not-allowed">Previous</button>
          <button className="bg-blue-100 border border-gray-300 px-3 py-1 rounded">
            1
          </button>
          <button className="text-gray-400 cursor-not-allowed">Next</button>
        </div>
      </div>

      {/* Centered Save Record Button */}
      <div className="flex justify-center mt-8">
        <button
          onClick={handleSaveRecord}
          className="bg-blue-600 text-white px-8 py-2 rounded shadow hover:bg-blue-700 font-bold text-lg"
        >
          Save Record
        </button>
      </div>

      <SalespersonModal
        isOpen={isSalespersonModalOpen}
        onClose={() => setIsSalespersonModalOpen(false)}
        onSalespersonAdded={(newSp) => {
          setSalespersons([
            ...salespersons,
            { value: newSp.id, label: `${newSp.name} (${newSp.code})` },
          ]);
        }}
      />
      <ProductModal
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        onProductAdded={handleProductAdded}
      />
    </div>
  );
}

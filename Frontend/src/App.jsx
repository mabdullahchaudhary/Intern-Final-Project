import { useState, useEffect } from "react";
import SaleTab from "./components/SaleTab";
import RecordsTab from "./components/RecordsTab";

function App() {
  const [activeTab, setActiveTab] = useState("Sale");
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleString());
  const [isTimeFrozen, setIsTimeFrozen] = useState(false);

  useEffect(() => {
    if (isTimeFrozen) return;

    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleString());
    }, 1000);

    return () => clearInterval(timer);
  }, [isTimeFrozen]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans p-6">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex gap-6 border-b border-gray-200 pb-3 mb-6">
          <button
            onClick={() => setActiveTab("Sale")}
            className={`text-lg font-semibold transition-all pb-1 ${
              activeTab === "Sale"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Sale
          </button>
          <button
            onClick={() => setActiveTab("Records")}
            className={`text-lg font-semibold transition-all pb-1 ${
              activeTab === "Records"
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Records
          </button>
        </div>

        {activeTab === "Sale" ? (
          <SaleTab
            currentTime={currentTime}
            setIsTimeFrozen={setIsTimeFrozen}
          />
        ) : (
          <RecordsTab />
        )}
      </div>
    </div>
  );
}

export default App;

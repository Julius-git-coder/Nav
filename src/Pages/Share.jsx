import React from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Share = () => {
  // Example toast functions
  const showSuccess = () => {
    toast.success("waoooo you are getting there!", {
      position: "top-center",
    });
  };

  const showError = () => {
    toast.error("❌ Error! Something went wrong.", {
      position: "top-right",
      autoClose: 4000,
    });
  };

  const showInfo = () => {
    toast.info("ℹ️ Just so you know...", {
      position: "bottom-left",
      autoClose: 5000,
    });
  };

  return (
    <div>
      <h2 className="text-lg font-bold mb-2">Notification Demo</h2>
      <div className="space-x-2">
        <button
          onClick={showSuccess}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Show Success
        </button>
        <button
          onClick={showError}
          className="px-4 py-2 bg-red-600 text-white rounded"
        >
          Show Error
        </button>
        <button
          onClick={showInfo}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Show Info
        </button>
      </div>

      {/* Toast container must be rendered somewhere in your app */}
      <ToastContainer />
    </div>
  );
};

export default Share;

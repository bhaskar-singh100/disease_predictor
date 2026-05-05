import React, { useState } from "react";
import DiseaseSelector from "./components/DiseaseSelector";
import HeartDiseaseForm from "./components/HeartDiseaseForm";
import SkinDiseaseForm from "./components/SkinDiseaseForm";
import PredictionResult from "./components/PredictionResult";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";
import { diseaseAPI } from "./services/api";

function App() {
  const [selectedDisease, setSelectedDisease] = useState("");
  const [currentStep, setCurrentStep] = useState("select"); // 'select', 'form', 'loading', 'result', 'error'
  const [predictionResult, setPredictionResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDiseaseSelect = (diseaseType) => {
    setSelectedDisease(diseaseType);
    if (diseaseType === "heart" || diseaseType === "skin") {
      setCurrentStep("form");
    } else {
      // For other diseases not yet implemented
      alert("This disease prediction is coming soon!");
    }
  };

  const handleFormSubmit = async (formData) => {
    setLoading(true);
    setCurrentStep("loading");

    try {
      console.log("Submitting form data:", formData);

      let result;
      if (selectedDisease === "heart") {
        result = await diseaseAPI.predictHeartDisease(formData);
      } else if (selectedDisease === "skin") {
        result = await diseaseAPI.predictSkinDisease(formData);
      }

      setPredictionResult(result);
      setCurrentStep("result");
    } catch (err) {
      console.error("Prediction error:", err);
      setError(err.message || "An unexpected error occurred");
      setCurrentStep("error");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedDisease("");
    setCurrentStep("select");
    setPredictionResult(null);
    setError("");
    setLoading(false);
  };

  const handleRetry = () => {
    setCurrentStep("form");
    setError("");
  };

  return (
    <div className="min-h-screen">
      {/* Header - Only show when not on home page */}
      {currentStep !== "select" && (
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="text-2xl font-bold text-blue-600">
                  🏥 MediPredict
                </div>
              </div>
              <nav className="flex space-x-4">
                <button
                  onClick={handleReset}
                  className="text-gray-600 hover:text-blue-600 transition-colors duration-300"
                >
                  Home
                </button>
              </nav>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main
        className={
          currentStep !== "select"
            ? "py-8 bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen"
            : ""
        }
      >
        {currentStep === "select" && (
          <DiseaseSelector
            selectedDisease={selectedDisease}
            onDiseaseSelect={handleDiseaseSelect}
          />
        )}

        {currentStep === "form" && selectedDisease === "heart" && (
          <div>
            {/* Breadcrumb */}
            <div className="max-w-4xl mx-auto px-6 mb-4">
              <nav className="flex" aria-label="Breadcrumb">
                <ol className="flex items-center space-x-4">
                  <li>
                    <button
                      onClick={handleReset}
                      className="text-gray-500 hover:text-gray-700 text-sm"
                    >
                      Disease Selection
                    </button>
                  </li>
                  <li>
                    <span className="text-gray-500 text-sm">/</span>
                  </li>
                  <li>
                    <span className="text-blue-600 text-sm font-medium">
                      Heart Disease Form
                    </span>
                  </li>
                </ol>
              </nav>
            </div>
            <HeartDiseaseForm onSubmit={handleFormSubmit} loading={loading} />
          </div>
        )}

        {currentStep === "form" && selectedDisease === "skin" && (
          <div>
            {/* Breadcrumb */}
            <div className="max-w-4xl mx-auto px-6 mb-4">
              <nav className="flex" aria-label="Breadcrumb">
                <ol className="flex items-center space-x-4">
                  <li>
                    <button
                      onClick={handleReset}
                      className="text-gray-500 hover:text-gray-700 text-sm"
                    >
                      Disease Selection
                    </button>
                  </li>
                  <li>
                    <span className="text-gray-500 text-sm">/</span>
                  </li>
                  <li>
                    <span className="text-blue-600 text-sm font-medium">
                      Skin Disease Analysis
                    </span>
                  </li>
                </ol>
              </nav>
            </div>
            <SkinDiseaseForm onSubmit={handleFormSubmit} isLoading={loading} />
          </div>
        )}

        {currentStep === "loading" && (
          <LoadingSpinner message="Analyzing your health data with our AI model..." />
        )}

        {currentStep === "result" && (
          <div>
            {/* Breadcrumb */}
            <div className="max-w-4xl mx-auto px-6 mb-4">
              <nav className="flex" aria-label="Breadcrumb">
                <ol className="flex items-center space-x-4">
                  <li>
                    <button
                      onClick={handleReset}
                      className="text-gray-500 hover:text-gray-700 text-sm"
                    >
                      Disease Selection
                    </button>
                  </li>
                  <li>
                    <span className="text-gray-500 text-sm">/</span>
                  </li>
                  <li>
                    <span className="text-gray-500 text-sm">
                      Heart Disease Form
                    </span>
                  </li>
                  <li>
                    <span className="text-gray-500 text-sm">/</span>
                  </li>
                  <li>
                    <span className="text-blue-600 text-sm font-medium">
                      Prediction Results
                    </span>
                  </li>
                </ol>
              </nav>
            </div>
            <PredictionResult
              result={predictionResult}
              onReset={handleReset}
              diseaseType={selectedDisease}
            />
          </div>
        )}

        {currentStep === "error" && (
          <ErrorMessage
            error={error}
            onRetry={handleRetry}
            onReset={handleReset}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="text-center text-gray-600 text-sm">
            <p>
              &copy; 2025 MediPredict. This tool is for informational purposes
              only and should not replace professional medical advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

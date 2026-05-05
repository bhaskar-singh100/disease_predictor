import React from "react";

const PredictionResult = ({ result, onReset, diseaseType = "heart" }) => {
  // Handle different result structures
  const isPositive = result?.prediction === 1 || result?.prediction === true;
  const confidence = result?.confidence || result?.probability_of_heart_disease;

  // Determine disease-specific information
  const getDiseaseInfo = () => {
    if (diseaseType === "skin" || result?.disease_type === "skin") {
      return {
        title: "Skin Condition Analysis",
        predictionText: result?.prediction || "Unknown",
        icon: "🧴",
        isClassification: true,
      };
    } else {
      return {
        title: "Heart Disease Prediction",
        predictionText: isPositive ? "Positive" : "Negative",
        icon: "❤️",
        isClassification: false,
      };
    }
  };

  const diseaseInfo = getDiseaseInfo();
  const isSkinDisease =
    diseaseType === "skin" || result?.disease_type === "skin";

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center">
          {/* Result Icon */}
          <div className="mb-6">
            <div
              className={`mx-auto w-20 h-20 ${
                isSkinDisease
                  ? "bg-blue-100"
                  : isPositive
                  ? "bg-red-100"
                  : "bg-green-100"
              } rounded-full flex items-center justify-center`}
            >
              <div className="text-4xl">{diseaseInfo.icon}</div>
            </div>
          </div>

          {/* Result Title */}
          <h2
            className={`text-3xl font-bold mb-4 ${
              isSkinDisease
                ? "text-blue-600"
                : isPositive
                ? "text-red-600"
                : "text-green-600"
            }`}
          >
            {isSkinDisease
              ? "Analysis Complete"
              : isPositive
              ? "High Risk Detected"
              : "Low Risk Detected"}
          </h2>

          {/* Prediction Details */}
          <div className="mb-6">
            <p className="text-lg text-gray-700 mb-2">
              {diseaseInfo.title}:{" "}
              <span
                className={`font-semibold ${
                  isSkinDisease
                    ? "text-blue-600"
                    : isPositive
                    ? "text-red-600"
                    : "text-green-600"
                }`}
              >
                {diseaseInfo.predictionText}
              </span>
            </p>
            {confidence && (
              <p className="text-sm text-gray-600">
                Confidence: {(confidence * 100).toFixed(1)}%
              </p>
            )}
          </div>

          {/* Skin Disease Specific Results */}
          {isSkinDisease && result?.all_probabilities && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                All Predictions:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {Object.entries(result.all_probabilities)
                  .sort(([, a], [, b]) => b - a)
                  .slice(0, 5)
                  .map(([condition, probability]) => (
                    <div
                      key={condition}
                      className="flex justify-between items-center p-2 bg-white rounded border"
                    >
                      <span className="text-sm font-medium text-gray-700">
                        {condition
                          .replace(/_/g, " ")
                          .replace(/\b\w/g, (l) => l.toUpperCase())}
                      </span>
                      <span className="text-sm text-blue-600 font-semibold">
                        {(probability * 100).toFixed(1)}%
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Medical Advice */}
          <div
            className={`rounded-lg p-6 mb-6 ${
              isSkinDisease
                ? "bg-blue-50 border border-blue-200"
                : isPositive
                ? "bg-red-50 border border-red-200"
                : "bg-yellow-50 border border-yellow-200"
            }`}
          >
            <h3
              className={`text-xl font-semibold mb-3 ${
                isSkinDisease
                  ? "text-blue-800"
                  : isPositive
                  ? "text-red-800"
                  : "text-yellow-800"
              }`}
            >
              Medical Recommendation
            </h3>

            {isSkinDisease ? (
              <div className="text-blue-700">
                <p className="mb-2">
                  🩺 <strong>Dermatological Consultation Recommended</strong>
                </p>
                <p className="mb-2">
                  Based on the image analysis, we've identified potential skin
                  conditions. Please consult with a dermatologist for proper
                  diagnosis and treatment.
                </p>
                <ul className="text-sm list-disc list-inside space-y-1">
                  <li>Schedule an appointment with a dermatologist</li>
                  <li>Bring the original image to your consultation</li>
                  <li>Monitor any changes in the condition</li>
                  <li>Follow proper skin care routine</li>
                  <li>Avoid self-medication without professional guidance</li>
                </ul>
              </div>
            ) : isPositive ? (
              <div className="text-red-700">
                <p className="mb-2">
                  ⚠️ <strong>Urgent Medical Attention Required</strong>
                </p>
                <p className="mb-2">
                  The prediction indicates a high risk for heart disease. Please
                  consult with a cardiologist or your primary care physician
                  immediately.
                </p>
                <ul className="text-sm list-disc list-inside space-y-1">
                  <li>
                    Schedule an appointment with a cardiologist as soon as
                    possible
                  </li>
                  <li>
                    Consider emergency care if you experience chest pain,
                    shortness of breath, or other cardiac symptoms
                  </li>
                  <li>
                    Bring these results and your complete medical history to
                    your appointment
                  </li>
                  <li>
                    Follow your doctor's advice regarding medications and
                    lifestyle changes
                  </li>
                </ul>
              </div>
            ) : (
              <div className="text-yellow-700">
                <p className="mb-2">
                  ✅ <strong>Preventive Care Recommended</strong>
                </p>
                <p className="mb-2">
                  While the prediction shows low risk, regular health checkups
                  are important for maintaining heart health.
                </p>
                <ul className="text-sm list-disc list-inside space-y-1">
                  <li>
                    Schedule regular checkups with your primary care physician
                  </li>
                  <li>
                    Maintain a healthy lifestyle with regular exercise and
                    balanced diet
                  </li>
                  <li>
                    Monitor your blood pressure and cholesterol levels regularly
                  </li>
                  <li>
                    Stay aware of any changes in your health and report them to
                    your doctor
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Disclaimer */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
            <h4 className="font-semibold text-gray-800 mb-2">
              Important Disclaimer
            </h4>
            <p className="text-sm text-gray-600 text-left">
              This prediction is based on machine learning algorithms and should
              not be considered as a definitive medical diagnosis. It is
              intended for informational purposes only and should not replace
              professional medical advice, diagnosis, or treatment. Always
              consult with qualified healthcare professionals for proper medical
              evaluation and treatment decisions.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onReset}
              className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-300"
            >
              New Prediction
            </button>
            <button
              onClick={() => window.print()}
              className="px-6 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition-colors duration-300"
            >
              Print Results
            </button>
          </div>

          {/* Emergency Contact Info */}
          {isPositive && (
            <div className="mt-6 p-4 bg-red-100 border border-red-300 rounded-lg">
              <h4 className="font-semibold text-red-800 mb-2">
                Emergency Contact
              </h4>
              <p className="text-sm text-red-700">
                If you are experiencing chest pain, difficulty breathing, or
                other emergency symptoms, call emergency services immediately.
              </p>
              <p className="text-lg font-bold text-red-800 mt-2">
                Emergency: 911 (US) | 999 (UK) | 112 (EU)
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PredictionResult;

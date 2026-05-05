import React from "react";

const ErrorMessage = ({ error, onRetry, onReset }) => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center">
          {/* Error Icon */}
          <div className="mb-6">
            <div className="mx-auto w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
              <svg
                className="w-12 h-12 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>

          {/* Error Title */}
          <h2 className="text-3xl font-bold text-red-600 mb-4">
            Prediction Failed
          </h2>

          {/* Error Message */}
          <div className="mb-6">
            <p className="text-lg text-gray-700 mb-2">
              We encountered an error while processing your request.
            </p>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-700 text-sm">
                <strong>Error:</strong> {error}
              </p>
            </div>
          </div>

          {/* Troubleshooting Tips */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-left">
            <h3 className="font-semibold text-yellow-800 mb-2">
              Troubleshooting Tips:
            </h3>
            <ul className="text-sm text-yellow-700 list-disc list-inside space-y-1">
              <li>Check your internet connection</li>
              <li>Ensure all form fields are filled correctly</li>
              <li>Verify that the backend server is running</li>
              <li>Try refreshing the page and submitting again</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {onRetry && (
              <button
                onClick={onRetry}
                className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors duration-300"
              >
                Try Again
              </button>
            )}
            <button
              onClick={onReset}
              className="px-6 py-3 bg-gray-500 text-white rounded-lg font-semibold hover:bg-gray-600 transition-colors duration-300"
            >
              Start Over
            </button>
          </div>

          {/* Support Information */}
          <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2">Need Help?</h4>
            <p className="text-sm text-gray-600">
              If the problem persists, please contact technical support or try
              again later.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;

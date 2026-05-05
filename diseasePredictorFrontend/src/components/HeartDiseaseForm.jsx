import React, { useState } from "react";

const HeartDiseaseForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    Age: "",
    Sex: "",
    ChestPainType: "",
    RestingBP: "",
    Cholesterol: "",
    FastingBS: "",
    RestingECG: "",
    MaxHR: "",
    ExerciseAngina: "",
    Oldpeak: "",
    ST_Slope: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.Age || formData.Age < 1 || formData.Age > 120) {
      newErrors.Age = "Please enter a valid age (1-120)";
    }
    if (!formData.Sex) newErrors.Sex = "Please select sex";
    if (!formData.ChestPainType)
      newErrors.ChestPainType = "Please select chest pain type";
    if (
      !formData.RestingBP ||
      formData.RestingBP < 70 ||
      formData.RestingBP > 250
    ) {
      newErrors.RestingBP = "Please enter valid resting BP (70-250)";
    }
    if (
      !formData.Cholesterol ||
      formData.Cholesterol < 100 ||
      formData.Cholesterol > 600
    ) {
      newErrors.Cholesterol = "Please enter valid cholesterol (100-600)";
    }
    if (!formData.FastingBS)
      newErrors.FastingBS = "Please select fasting blood sugar";
    if (!formData.RestingECG)
      newErrors.RestingECG = "Please select resting ECG";
    if (!formData.MaxHR || formData.MaxHR < 60 || formData.MaxHR > 220) {
      newErrors.MaxHR = "Please enter valid max heart rate (60-220)";
    }
    if (!formData.ExerciseAngina)
      newErrors.ExerciseAngina = "Please select exercise angina";
    if (!formData.Oldpeak || formData.Oldpeak < 0 || formData.Oldpeak > 10) {
      newErrors.Oldpeak = "Please enter valid oldpeak (0-10)";
    }
    if (!formData.ST_Slope) newErrors.ST_Slope = "Please select ST slope";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Convert numeric fields to appropriate types
      const processedData = {
        ...formData,
        Age: parseInt(formData.Age),
        RestingBP: parseInt(formData.RestingBP),
        Cholesterol: parseInt(formData.Cholesterol),
        FastingBS: parseInt(formData.FastingBS),
        MaxHR: parseInt(formData.MaxHR),
        Oldpeak: parseFloat(formData.Oldpeak),
      };
      onSubmit(processedData);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Heart Disease Assessment
          </h2>
          <p className="text-gray-600">
            Please fill in all the required information
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Age *
              </label>
              <input
                type="number"
                name="Age"
                value={formData.Age}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.Age ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Enter age"
              />
              {errors.Age && (
                <p className="text-red-500 text-sm mt-1">{errors.Age}</p>
              )}
            </div>

            {/* Sex */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sex *
              </label>
              <select
                name="Sex"
                value={formData.Sex}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.Sex ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select sex</option>
                <option value="M">Male</option>
                <option value="F">Female</option>
              </select>
              {errors.Sex && (
                <p className="text-red-500 text-sm mt-1">{errors.Sex}</p>
              )}
            </div>

            {/* Chest Pain Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Chest Pain Type *
              </label>
              <select
                name="ChestPainType"
                value={formData.ChestPainType}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.ChestPainType ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select chest pain type</option>
                <option value="ASY">Asymptomatic</option>
                <option value="ATA">Atypical Angina</option>
                <option value="NAP">Non-Anginal Pain</option>
                <option value="TA">Typical Angina</option>
              </select>
              {errors.ChestPainType && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.ChestPainType}
                </p>
              )}
            </div>

            {/* Resting BP */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Resting Blood Pressure *
              </label>
              <input
                type="number"
                name="RestingBP"
                value={formData.RestingBP}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.RestingBP ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Enter resting BP (mmHg)"
              />
              {errors.RestingBP && (
                <p className="text-red-500 text-sm mt-1">{errors.RestingBP}</p>
              )}
            </div>

            {/* Cholesterol */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cholesterol *
              </label>
              <input
                type="number"
                name="Cholesterol"
                value={formData.Cholesterol}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.Cholesterol ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Enter cholesterol (mg/dl)"
              />
              {errors.Cholesterol && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.Cholesterol}
                </p>
              )}
            </div>

            {/* Fasting Blood Sugar */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fasting Blood Sugar &gt; 120 mg/dl *
              </label>
              <select
                name="FastingBS"
                value={formData.FastingBS}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.FastingBS ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select</option>
                <option value="1">Yes</option>
                <option value="0">No</option>
              </select>
              {errors.FastingBS && (
                <p className="text-red-500 text-sm mt-1">{errors.FastingBS}</p>
              )}
            </div>

            {/* Resting ECG */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Resting ECG *
              </label>
              <select
                name="RestingECG"
                value={formData.RestingECG}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.RestingECG ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select resting ECG</option>
                <option value="Normal">Normal</option>
                <option value="ST">ST-T wave abnormality</option>
                <option value="LVH">Left ventricular hypertrophy</option>
              </select>
              {errors.RestingECG && (
                <p className="text-red-500 text-sm mt-1">{errors.RestingECG}</p>
              )}
            </div>

            {/* Max Heart Rate */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Maximum Heart Rate *
              </label>
              <input
                type="number"
                name="MaxHR"
                value={formData.MaxHR}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.MaxHR ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Enter maximum heart rate"
              />
              {errors.MaxHR && (
                <p className="text-red-500 text-sm mt-1">{errors.MaxHR}</p>
              )}
            </div>

            {/* Exercise Angina */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Exercise Induced Angina *
              </label>
              <select
                name="ExerciseAngina"
                value={formData.ExerciseAngina}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.ExerciseAngina ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select</option>
                <option value="Y">Yes</option>
                <option value="N">No</option>
              </select>
              {errors.ExerciseAngina && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.ExerciseAngina}
                </p>
              )}
            </div>

            {/* Oldpeak */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Oldpeak *
              </label>
              <input
                type="number"
                step="0.1"
                name="Oldpeak"
                value={formData.Oldpeak}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.Oldpeak ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Enter oldpeak value"
              />
              {errors.Oldpeak && (
                <p className="text-red-500 text-sm mt-1">{errors.Oldpeak}</p>
              )}
            </div>

            {/* ST Slope */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ST Slope *
              </label>
              <select
                name="ST_Slope"
                value={formData.ST_Slope}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.ST_Slope ? "border-red-500" : "border-gray-300"
                }`}
              >
                <option value="">Select ST slope</option>
                <option value="Up">Upsloping</option>
                <option value="Flat">Flat</option>
                <option value="Down">Downsloping</option>
              </select>
              {errors.ST_Slope && (
                <p className="text-red-500 text-sm mt-1">{errors.ST_Slope}</p>
              )}
            </div>
          </div>

          <div className="flex justify-center mt-8">
            <button
              type="submit"
              disabled={loading}
              className={`px-8 py-3 rounded-lg font-semibold text-white transition-all duration-300 ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-500 hover:bg-blue-600 hover:shadow-lg"
              }`}
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Predicting...
                </div>
              ) : (
                "Predict Heart Disease"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HeartDiseaseForm;

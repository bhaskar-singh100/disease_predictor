import React from "react";

const DiseaseSelector = ({ selectedDisease, onDiseaseSelect }) => {
  const diseases = [
    {
      id: "heart",
      name: "Heart Disease",
      icon: "❤️",
      description: "Cardiovascular health prediction using advanced AI",
      available: true,
    },
    {
      id: "skin",
      name: "Skin Disease",
      icon: "🧴",
      description: "Dermatological condition analysis using image recognition",
      available: true,
    },
    {
      id: "diabetes",
      name: "Diabetes",
      icon: "🩸",
      description: "Blood sugar level assessment",
      available: false,
    },
    {
      id: "lung",
      name: "Lung Disease",
      icon: "🫁",
      description: "Respiratory health evaluation",
      available: false,
    },
  ];

  const features = [
    {
      icon: "🔬",
      title: "AI-Powered Analysis",
      description:
        "Advanced machine learning algorithms trained on medical data",
    },
    {
      icon: "⚡",
      title: "Instant Results",
      description: "Get predictions in seconds with detailed explanations",
    },
    {
      icon: "🔒",
      title: "Secure & Private",
      description: "Your health data is processed securely and never stored",
    },
    {
      icon: "👨‍⚕️",
      title: "Medical Guidelines",
      description: "Based on established medical research and guidelines",
    },
  ];

  const stats = [
    { number: "10,000+", label: "Predictions Made" },
    { number: "85%", label: "Accuracy Rate" },
    { number: "24/7", label: "Available" },
    { number: "4", label: "Disease Types" },
  ];

  const testimonials = [
    {
      name: "Dr. Sarah Johnson",
      role: "Cardiologist",
      text: "This tool provides valuable insights for preliminary health assessments.",
      avatar: "👩‍⚕️",
    },
    {
      name: "Michael Chen",
      role: "Health Enthusiast",
      text: "Easy to use and gives me peace of mind about my health conditions.",
      avatar: "👨",
    },
    {
      name: "Dr. Emily Rodriguez",
      role: "General Practitioner",
      text: "A great supplementary tool for patient education and awareness.",
      avatar: "👩‍⚕️",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-6xl font-bold text-gray-900 mb-6 leading-tight">
              AI-Powered <span className="text-blue-600">Health</span>{" "}
              Predictions
            </h1>
            <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
              Get instant health assessments using advanced machine learning
              algorithms. Our AI analyzes your symptoms and medical data to
              provide accurate predictions for various health conditions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="bg-white p-4 rounded-lg shadow-md">
                <span className="text-sm text-gray-600">⚠️ Important:</span>
                <span className="text-sm text-gray-800 ml-1">
                  This is for educational purposes only. Always consult a
                  healthcare professional.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disease Selection Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Choose Your Health Assessment
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Select from our range of AI-powered health prediction tools. Each
              assessment uses specific medical parameters to provide accurate
              results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {diseases.map((disease) => (
              <div
                key={disease.id}
                onClick={() => disease.available && onDiseaseSelect(disease.id)}
                className={`
                  relative rounded-xl border-2 p-8 text-center transition-all duration-300 transform hover:scale-105
                  ${
                    disease.available
                      ? `cursor-pointer hover:shadow-xl ${
                          selectedDisease === disease.id
                            ? "border-blue-500 bg-blue-50 shadow-lg"
                            : "border-gray-200 bg-white hover:border-blue-300"
                        }`
                      : "bg-gray-50 border-gray-200 opacity-60 cursor-not-allowed"
                  }
                `}
              >
                {!disease.available && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                      Coming Soon
                    </span>
                  </div>
                )}

                <div className="text-5xl mb-4">{disease.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {disease.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {disease.description}
                </p>

                {disease.available && selectedDisease === disease.id && (
                  <div className="mt-4">
                    <span className="inline-block px-4 py-2 bg-blue-500 text-white text-sm rounded-full font-medium">
                      ✓ Selected
                    </span>
                  </div>
                )}

                {disease.available && selectedDisease !== disease.id && (
                  <div className="mt-4">
                    <button className="inline-block px-4 py-2 border border-blue-500 text-blue-500 text-sm rounded-full font-medium hover:bg-blue-500 hover:text-white transition-colors">
                      Select Assessment
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our AI Health Predictor?
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Our platform combines cutting-edge AI technology with medical
              expertise to provide reliable health assessments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-700">
              Simple 3-step process to get your health assessment
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Select Assessment</h3>
              <p className="text-gray-600">
                Choose the health condition you want to assess from our
                available options.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">Fill Details</h3>
              <p className="text-gray-600">
                Enter your medical information and symptoms in our secure form.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Get Results</h3>
              <p className="text-gray-600">
                Receive instant AI-powered predictions with detailed
                recommendations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Healthcare Professionals Say
            </h2>
            <p className="text-lg text-gray-700">
              Trusted by medical professionals and health enthusiasts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-lg">
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-4">{testimonial.avatar}</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Check Your Health?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Start with our heart disease assessment and take control of your
            health today.
          </p>
          <button
            onClick={() => onDiseaseSelect("heart")}
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors transform hover:scale-105"
          >
            Start Heart Assessment →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">🏥 MediPredict</h3>
              <p className="text-gray-400">
                AI-powered health assessments for better healthcare decisions.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Assessments</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Heart Disease
                  </a>
                </li>
                <li>
                  <span className="text-gray-500">Skin Disease (Soon)</span>
                </li>
                <li>
                  <span className="text-gray-500">Diabetes (Soon)</span>
                </li>
                <li>
                  <span className="text-gray-500">Lung Disease (Soon)</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Disclaimer</h4>
              <p className="text-gray-400 text-sm">
                This tool is for educational purposes only. Always consult with
                healthcare professionals for medical advice.
              </p>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 MediPredict. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DiseaseSelector;

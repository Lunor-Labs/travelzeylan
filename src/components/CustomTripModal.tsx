import React, { useState } from 'react';
import { X, Send, Calendar, Users, MapPin, Heart, Camera, Utensils } from 'lucide-react';

interface CustomTripModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CustomTripModal: React.FC<CustomTripModalProps> = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    travelDates: '',
    duration: '',
    groupSize: '',
    budget: '',
    interests: [] as string[],
    accommodationType: '',
    specialRequests: '',
    previousVisit: '',
    travelStyle: ''
  });

  const interests = [
    { id: 'culture', label: 'Cultural Sites', icon: <MapPin className="w-5 h-5" /> },
    { id: 'wildlife', label: 'Wildlife Safari', icon: <Camera className="w-5 h-5" /> },
    { id: 'beaches', label: 'Beach Relaxation', icon: <Heart className="w-5 h-5" /> },
    { id: 'adventure', label: 'Adventure Sports', icon: <Users className="w-5 h-5" /> },
    { id: 'food', label: 'Culinary Experience', icon: <Utensils className="w-5 h-5" /> },
    { id: 'nature', label: 'Nature & Hiking', icon: <MapPin className="w-5 h-5" /> }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleInterestToggle = (interestId: string) => {
    setFormData({
      ...formData,
      interests: formData.interests.includes(interestId)
        ? formData.interests.filter(id => id !== interestId)
        : [...formData.interests, interestId]
    });
  };

  const handleSubmit = () => {
    const message = `🌴 *Custom Sri Lanka Trip Request* 🌴

👤 *Personal Details:*
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

📅 *Travel Details:*
Travel Dates: ${formData.travelDates}
Duration: ${formData.duration}
Group Size: ${formData.groupSize}
Budget Range: ${formData.budget}

🎯 *Interests:*
${formData.interests.map(id => interests.find(i => i.id === id)?.label).join(', ')}

🏨 *Accommodation:* ${formData.accommodationType}
🎨 *Travel Style:* ${formData.travelStyle}
🌟 *Previous Visit:* ${formData.previousVisit}

💬 *Special Requests:*
${formData.specialRequests}

---
*Sent from TravelZeylan Website*`;

    const whatsappNumber = '+4912345678901'; // Replace with actual WhatsApp number
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900">Plan Your Custom Trip</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">Step {currentStep} of 3</span>
              <span className="text-sm text-gray-500">
                {currentStep === 1 && 'Personal Information'}
                {currentStep === 2 && 'Travel Preferences'}
                {currentStep === 3 && 'Final Details'}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-sky-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / 3) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  placeholder="+49 123 456 7890"
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Travel Dates</label>
                  <input
                    type="text"
                    name="travelDates"
                    value={formData.travelDates}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                    placeholder="e.g., March 2024 or Flexible"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Trip Duration</label>
                  <select
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  >
                    <option value="">Select duration</option>
                    <option value="5-7 days">5-7 days</option>
                    <option value="8-10 days">8-10 days</option>
                    <option value="11-14 days">11-14 days</option>
                    <option value="15+ days">15+ days</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Travel Preferences */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Group Size</label>
                  <select
                    name="groupSize"
                    value={formData.groupSize}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  >
                    <option value="">Select group size</option>
                    <option value="1-2 people">1-2 people</option>
                    <option value="3-4 people">3-4 people</option>
                    <option value="5-8 people">5-8 people</option>
                    <option value="9+ people">9+ people</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Budget Range (per person)</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  >
                    <option value="">Select budget</option>
                    <option value="€500-1000">€500-1000</option>
                    <option value="€1000-1500">€1000-1500</option>
                    <option value="€1500-2500">€1500-2500</option>
                    <option value="€2500+">€2500+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">What interests you most? (Select all that apply)</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {interests.map((interest) => (
                    <button
                      key={interest.id}
                      type="button"
                      onClick={() => handleInterestToggle(interest.id)}
                      className={`p-3 rounded-lg border-2 transition-all flex flex-col items-center text-center ${
                        formData.interests.includes(interest.id)
                          ? 'border-sky-500 bg-sky-50 text-sky-700'
                          : 'border-gray-200 hover:border-sky-300'
                      }`}
                    >
                      {interest.icon}
                      <span className="text-sm font-medium mt-1">{interest.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Accommodation Preference</label>
                <select
                  name="accommodationType"
                  value={formData.accommodationType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                >
                  <option value="">Select accommodation type</option>
                  <option value="Budget Hotels">Budget Hotels</option>
                  <option value="Mid-range Hotels">Mid-range Hotels</option>
                  <option value="Luxury Hotels">Luxury Hotels</option>
                  <option value="Boutique Properties">Boutique Properties</option>
                  <option value="Mix of different types">Mix of different types</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 3: Final Details */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Travel Style</label>
                <select
                  name="travelStyle"
                  value={formData.travelStyle}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                >
                  <option value="">Select travel style</option>
                  <option value="Relaxed and leisurely">Relaxed and leisurely</option>
                  <option value="Active and adventurous">Active and adventurous</option>
                  <option value="Cultural immersion">Cultural immersion</option>
                  <option value="Mix of everything">Mix of everything</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Have you visited Sri Lanka before?</label>
                <select
                  name="previousVisit"
                  value={formData.previousVisit}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                >
                  <option value="">Select option</option>
                  <option value="First time visitor">First time visitor</option>
                  <option value="Been once before">Been once before</option>
                  <option value="Multiple visits">Multiple visits</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests or Requirements</label>
                <textarea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent resize-none"
                  placeholder="Any dietary restrictions, accessibility needs, special occasions, or other requirements..."
                ></textarea>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                currentStep === 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Previous
            </button>

            {currentStep < 3 ? (
              <button
                onClick={nextStep}
                className="bg-sky-600 text-white px-6 py-3 rounded-lg hover:bg-sky-700 transition-colors font-medium"
              >
                Next Step
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center"
              >
                <Send className="w-5 h-5 mr-2" />
                Send to WhatsApp
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomTripModal;
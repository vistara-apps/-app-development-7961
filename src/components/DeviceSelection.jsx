import React, { useState } from 'react';
import { Smartphone, Monitor, Tablet, ArrowRight } from 'lucide-react';

const DeviceSelection = ({ onNext, onBack }) => {
  const [selectedDevice, setSelectedDevice] = useState('');
  const [issue, setIssue] = useState('');

  const devices = [
    { id: 'iphone', name: 'iPhone', icon: Smartphone, popular: true },
    { id: 'android', name: 'Android', icon: Smartphone, popular: true },
    { id: 'tablet', name: 'Tablet', icon: Tablet, popular: false },
    { id: 'other', name: 'Other', icon: Monitor, popular: false },
  ];

  const commonIssues = [
    'Cracked Screen',
    'Battery Replacement',
    'Water Damage',
    'Charging Port Issue',
    'Software Problems',
    'Other',
  ];

  const handleNext = () => {
    if (selectedDevice && issue) {
      onNext({
        deviceType: selectedDevice,
        issueDescription: issue,
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-text">What needs fixing?</h1>
        <p className="text-muted">Select your device and describe the issue</p>
      </div>

      {/* Device Selection */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-text">Device Type</h2>
        <div className="grid grid-cols-2 gap-4">
          {devices.map((device) => (
            <button
              key={device.id}
              onClick={() => setSelectedDevice(device.id)}
              className={`p-6 rounded-lg border-2 transition-all duration-200 text-left ${
                selectedDevice === device.id
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-primary/50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <device.icon className={`w-6 h-6 ${
                  selectedDevice === device.id ? 'text-primary' : 'text-muted'
                }`} />
                <div>
                  <div className="font-medium text-text">{device.name}</div>
                  {device.popular && (
                    <div className="text-xs text-primary">Popular</div>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Issue Selection */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-text">What's the issue?</h2>
        <div className="grid grid-cols-2 gap-3">
          {commonIssues.map((issueOption) => (
            <button
              key={issueOption}
              onClick={() => setIssue(issueOption)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                issue === issueOption
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-gray-200 hover:border-primary/50 text-text'
              }`}
            >
              <div className="font-medium">{issueOption}</div>
            </button>
          ))}
        </div>
        
        {issue === 'Other' && (
          <textarea
            placeholder="Describe your issue..."
            className="w-full p-4 border border-gray-200 rounded-lg focus:border-primary focus:outline-none resize-none"
            rows={3}
            onChange={(e) => setIssue(e.target.value)}
          />
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-4">
        <button onClick={onBack} className="btn-secondary">
          Back
        </button>
        <button
          onClick={handleNext}
          disabled={!selectedDevice || !issue}
          className={`btn-primary inline-flex items-center space-x-2 ${
            !selectedDevice || !issue ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <span>Continue</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default DeviceSelection;
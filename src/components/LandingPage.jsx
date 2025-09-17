import React from 'react';
import { MapPin, Clock, Shield, DollarSign, ArrowRight } from 'lucide-react';

const LandingPage = ({ onStart }) => {
  const features = [
    {
      icon: MapPin,
      title: 'On-Demand Service',
      description: 'Get your phone fixed wherever you are',
    },
    {
      icon: Clock,
      title: 'Flexible Scheduling',
      description: 'Choose a time that fits your schedule',
    },
    {
      icon: Shield,
      title: 'Certified Technicians',
      description: 'Vetted professionals you can trust',
    },
    {
      icon: DollarSign,
      title: 'Transparent Pricing',
      description: 'Know the cost upfront with warranty',
    },
  ];

  return (
    <div className="text-center space-y-12">
      {/* Hero Section */}
      <div className="space-y-6">
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-text leading-tight">
            On-demand phone repair,<br />
            <span className="text-primary">delivered to your door</span>
          </h1>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Connect with certified mobile repair technicians for convenient, 
            at-any-location phone fixes.
          </p>
        </div>
        
        <button
          onClick={onStart}
          className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2 hover:scale-105 transform transition-all duration-200"
        >
          <span>Get Started</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {features.map((feature, index) => (
          <div key={index} className="card text-center space-y-4 hover:shadow-lg transition-shadow duration-200">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
              <feature.icon className="w-6 h-6 text-primary" />
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-text">{feature.title}</h3>
              <p className="text-sm text-muted">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Stats Section */}
      <div className="bg-surface rounded-xl p-8 shadow-card">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">500+</div>
            <div className="text-muted">Certified Technicians</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">10k+</div>
            <div className="text-muted">Repairs Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary">4.9★</div>
            <div className="text-muted">Average Rating</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
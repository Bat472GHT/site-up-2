import React, { useState } from 'react';

const serviceTypes = [
  { id: 'audit', name: 'Audit énergétique' },
  { id: 'contract', name: 'Optimisation de contrat' },
  { id: 'regulations', name: 'Accompagnement réglementaire' },
  { id: 'efficiency', name: 'Performance énergétique' },
  { id: 'transition', name: 'Transition écologique' },
];

const availableDates = [
  { date: '2025-04-20', slots: ['09:00', '11:00', '14:00', '16:00'] },
  { date: '2025-04-21', slots: ['09:00', '11:00', '14:00', '16:00'] },
  { date: '2025-04-22', slots: ['09:00', '11:00', '14:00', '16:00'] },
  { date: '2025-04-23', slots: ['09:00', '11:00', '14:00', '16:00'] },
  { date: '2025-04-24', slots: ['09:00', '11:00', '14:00', '16:00'] },
];

const AppointmentForm: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDateSelect = (date: string) => {
    setFormData(prev => ({ ...prev, date, time: '' }));
  };

  const handleTimeSelect = (time: string) => {
    setFormData(prev => ({ ...prev, time }));
  };

  const nextStep = () => {
    setStep(prev => prev + 1);
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1500);
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };

  if (submitSuccess) {
    return (
      <div className="text-center p-8 bg-white rounded-lg shadow-md max-w-md mx-auto">
        <div className="w-16 h-16 bg-accent-100 text-accent-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-medium text-primary-900 mb-4">Rendez-vous confirmé !</h3>
        <p className="text-gray-600 mb-6">
          Votre rendez-vous pour un {serviceTypes.find(s => s.id === formData.service)?.name} 
          le {formatDate(formData.date)} à {formData.time} a été réservé avec succès.
        </p>
        <p className="text-gray-600 mb-6">
          Un email de confirmation a été envoyé à {formData.email}.
        </p>
        <button
          onClick={() => window.location.href = '/'}
          className="btn btn-primary"
        >
          Retour à l'accueil
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {[1, 2, 3].map((stepNumber) => (
            <div key={stepNumber} className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step >= stepNumber
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {stepNumber}
              </div>
              <span className="text-xs mt-2 hidden md:block">
                {stepNumber === 1
                  ? 'Service'
                  : stepNumber === 2
                  ? 'Date & Heure'
                  : 'Informations'}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 h-1 w-full bg-gray-200 relative">
          <div
            className="absolute h-full bg-primary-600 transition-all duration-300"
            style={{ width: `${((step - 1) / 2) * 100}%` }}
          ></div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Step 1: Service Selection */}
        {step === 1 && (
          <div className="animate-fade-in">
            <h3 className="text-xl font-medium text-primary-900 mb-6">
              Choisissez un service
            </h3>
            <div className="space-y-4">
              {serviceTypes.map((service) => (
                <label
                  key={service.id}
                  className={`block p-4 border rounded-md cursor-pointer transition-all ${
                    formData.service === service.id
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300'
                  }`}
                >
                  <div className="flex items-center">
                    <input
                      type="radio"
                      name="service"
                      value={service.id}
                      checked={formData.service === service.id}
                      onChange={handleChange}
                      className="h-4 w-4 text-primary-600"
                    />
                    <span className="ml-3 font-medium">{service.name}</span>
                  </div>
                </label>
              ))}
            </div>
            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={nextStep}
                disabled={!formData.service}
                className={`btn btn-primary ${
                  !formData.service ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                Suivant
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Date & Time Selection */}
        {step === 2 && (
          <div className="animate-fade-in">
            <h3 className="text-xl font-medium text-primary-900 mb-6">
              Choisissez une date et un horaire
            </h3>
            
            <div className="mb-6">
              <h4 className="font-medium text-gray-700 mb-3">Sélectionnez une date :</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {availableDates.map((item) => (
                  <button
                    key={item.date}
                    type="button"
                    onClick={() => handleDateSelect(item.date)}
                    className={`p-3 border rounded-md text-center transition-all ${
                      formData.date === item.date
                        ? 'bg-primary-50 border-primary-600 text-primary-700'
                        : 'border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <span className="text-sm block">
                      {new Date(item.date).toLocaleDateString('fr-FR', {
                        weekday: 'short',
                        day: 'numeric',
                        month: 'short',
                      })}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            
            {formData.date && (
              <div className="mb-6 animate-fade-in">
                <h4 className="font-medium text-gray-700 mb-3">Sélectionnez un horaire :</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {availableDates
                    .find(item => item.date === formData.date)
                    ?.slots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => handleTimeSelect(time)}
                        className={`p-3 border rounded-md text-center transition-all ${
                          formData.time === time
                            ? 'bg-primary-50 border-primary-600 text-primary-700'
                            : 'border-gray-200 hover:border-primary-300'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                </div>
              </div>
            )}
            
            <div className="mt-8 flex justify-between">
              <button
                type="button"
                onClick={prevStep}
                className="btn btn-secondary"
              >
                Précédent
              </button>
              <button
                type="button"
                onClick={nextStep}
                disabled={!formData.date || !formData.time}
                className={`btn btn-primary ${
                  !formData.date || !formData.time ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                Suivant
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Personal Information */}
        {step === 3 && (
          <div className="animate-fade-in">
            <h3 className="text-xl font-medium text-primary-900 mb-6">
              Vos informations
            </h3>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
                
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                    Entreprise *
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    required
                    value={formData.company}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Message (optionnel)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  className="input-field resize-none"
                  placeholder="Précisez votre demande ou vos besoins spécifiques"
                ></textarea>
              </div>
              
              <div className="bg-primary-50 border border-primary-100 rounded-md p-4">
                <h4 className="font-medium text-primary-900 mb-2">Récapitulatif du rendez-vous</h4>
                <div className="text-gray-700 space-y-1">
                  <p>
                    <span className="font-medium">Service :</span>{' '}
                    {serviceTypes.find(s => s.id === formData.service)?.name}
                  </p>
                  <p>
                    <span className="font-medium">Date :</span>{' '}
                    {formData.date && formatDate(formData.date)}
                  </p>
                  <p>
                    <span className="font-medium">Heure :</span>{' '}
                    {formData.time}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex justify-between">
              <button
                type="button"
                onClick={prevStep}
                className="btn btn-secondary"
              >
                Précédent
              </button>
              <button
                type="submit"
                disabled={isSubmitting || !formData.name || !formData.email || !formData.phone || !formData.company}
                className="btn btn-primary"
              >
                {isSubmitting ? 'Confirmation en cours...' : 'Confirmer le rendez-vous'}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default AppointmentForm;
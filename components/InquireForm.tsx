import React, { useState } from 'react';
import { Phone, Mail, CheckCircle } from 'lucide-react';
import { Button } from './ui/Button';

export const InquireForm: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    program: 'Cosmetology',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call with 1.5 second delay
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      
      // Reset form after submission
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        program: 'Cosmetology',
        message: ''
      });
      
      // Auto-hide success message after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="inquire" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-5">
            <h2 className="text-4xl md:text-6xl font-medium mb-8 leading-tight">
              Start your <br/>
              journey today.
            </h2>
            <p className="text-zinc-600 mb-8 text-lg">
              Ready to turn your passion into a profession? Fill out the form to schedule a tour or speak with an admissions advisor.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-black" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wide">Phone</p>
                  <p className="font-medium">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-black" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wide">Email</p>
                  <p className="font-medium">admissions@bellissima.edu</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-zinc-50 p-8 md:p-12 rounded-[2rem]">
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="mb-6 animate-in fade-in zoom-in duration-500">
                  <CheckCircle className="w-16 h-16 text-green-600 mx-auto" />
                </div>
                <h3 className="text-2xl font-semibold text-black mb-3">Inquiry Submitted!</h3>
                <p className="text-zinc-600 mb-2">Thank you for your interest in Bellissima Beauty Academy.</p>
                <p className="text-zinc-600">We will contact you shortly at <span className="font-medium">{formData.email}</span></p>
                <p className="text-sm text-zinc-500 mt-4">This message will close automatically.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium ml-2">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-6 py-4 rounded-xl bg-white border-none focus:ring-1 focus:ring-black outline-none transition-shadow"
                      placeholder="Jane"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium ml-2">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-6 py-4 rounded-xl bg-white border-none focus:ring-1 focus:ring-black outline-none transition-shadow"
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium ml-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-6 py-4 rounded-xl bg-white border-none focus:ring-1 focus:ring-black outline-none transition-shadow"
                    placeholder="jane@example.com"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="program" className="text-sm font-medium ml-2">Interested Program</label>
                  <div className="relative">
                    <select
                      id="program"
                      name="program"
                      value={formData.program}
                      onChange={handleChange}
                      className="w-full px-6 py-4 rounded-xl bg-white border-none focus:ring-1 focus:ring-black outline-none appearance-none cursor-pointer"
                    >
                      <option value="Cosmetology">Cosmetology</option>
                      <option value="Esthetics">Esthetics</option>
                      <option value="Barbering">Barbering</option>
                      <option value="Nail Tech">Nail Technology</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
                      ▼
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium ml-2">Message (Optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-6 py-4 rounded-xl bg-white border-none focus:ring-1 focus:ring-black outline-none transition-shadow resize-none"
                    placeholder="Tell us about your goals..."
                  ></textarea>
                </div>

                <Button 
                  type="submit" 
                  className="w-full py-4 text-lg mt-4"
                  disabled={isLoading}
                >
                  {isLoading ? 'Submitting...' : 'Submit Inquiry'}
                </Button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};
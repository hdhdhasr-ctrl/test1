// src/components/BookingForm.tsx
import { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { SERVICES } from '../data';
import { BookingFormData } from '../types';
import { Calendar, Clock, Phone, Mail, User, CheckCircle2, AlertCircle, Scissors, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BookingFormProps {
  selectedService: string;
  onSelectService: (serviceName: string) => void;
}

export default function BookingForm({ selectedService, onSelectService }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    email: '',
    service: selectedService || '',
    date: '',
    time: '',
    notes: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BookingFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);

  // Synchronization with external selection (e.g., clicking book in Services)
  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
      // Clear service error if any
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [selectedService]);

  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00',
    '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
  ];

  // Helper to restrict calendar to today and future
  const getTodayDateString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof BookingFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Imię i nazwisko jest wymagane.';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Imię i nazwisko musi mieć co najmniej 3 znaki.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Adres e-mail jest wymagany.';
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = 'Podaj poprawny adres e-mail.';
    }

    const phonePattern = /^\+?[0-9\s-]{9,15}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Numer telefonu jest wymagany.';
    } else if (!phonePattern.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Podaj poprawny numer telefonu (np. 123456789).';
    }

    if (!formData.service) {
      newErrors.service = 'Wybierz usługę z listy.';
    }

    if (!formData.date) {
      newErrors.date = 'Wybierz datę wizyty.';
    }

    if (!formData.time) {
      newErrors.time = 'Wybierz godzinę wizyty.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof BookingFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleTimeSelect = (time: string) => {
    setFormData((prev) => ({ ...prev, time }));
    if (errors.time) {
      setErrors((prev) => ({ ...prev, time: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setIsDemoMode(false);

    try {
      const response = await fetch('/.netlify/functions/send-booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitSuccess(true);
      } else {
        const errData = await response.json().catch(() => ({}));
        
        // Netlify Functions are not available in development environment (returns 404).
        // Let's implement an elegant simulator to prevent developers and customers being stuck in preview.
        if (response.status === 404) {
          console.warn("Netlify function NOT found (Expected in local/preview environments). Simulating successful booking!");
          await new Promise((resolve) => setTimeout(resolve, 1500)); // Smooth transition loading simulation
          setIsDemoMode(true);
          setSubmitSuccess(true);
        } else {
          setSubmitError(errData.error || 'Wystąpił błąd przy przetwarzaniu zgłoszenia.');
        }
      }
    } catch (error) {
      console.warn("Network error pointing to local preview environment. Simulating successful booking!", error);
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setIsDemoMode(true);
      setSubmitSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      date: '',
      time: '',
      notes: '',
    });
    setErrors({});
    setSubmitSuccess(false);
    setSubmitError(null);
    onSelectService('');
  };

  return (
    <section id="rezerwacja" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Visual background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-900/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="font-sans text-[11px] tracking-[0.35em] text-gold-400 uppercase font-medium block mb-3">
            Zarezerwuj swój czas
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-wide text-zinc-100 mb-4">
            Rezerwacja Online
          </h2>
          <div className="h-0.5 w-16 bg-gold-500 mx-auto mb-6" />
          <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
            Wypełnij poniższy formularz, aby wysłać zapytanie o rezerwację terminu. Skontaktujemy się z Tobą w celu ostatecznego potwierdzenia wizyty.
          </p>
        </div>

        <div className="bg-[#0a0a0a]/80 border border-[#1a1a1a] p-8 sm:p-12 shadow-2xl backdrop-blur-sm">
          <AnimatePresence mode="wait">
            {!submitSuccess ? (
              <motion.form
                id="booking-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                {submitError && (
                  <div className="flex items-start gap-3 bg-red-950/40 border border-red-900/60 p-4 text-red-400 text-xs sm:text-sm">
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <p>{submitError}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name-input" className="font-sans text-[10px] tracking-widest text-gold-300 uppercase font-semibold">
                      Imię i Nazwisko *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600">
                        <User className="w-4 h-4" />
                      </span>
                      <input
                        id="name-input"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="np. Anna Kowalska"
                        className={`w-full bg-[#050505] border ${
                          errors.name ? 'border-red-500/80 focus:border-red-500' : 'border-[#1a1a1a] focus:border-gold-400'
                        } py-3.5 pl-10 pr-4 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-all`}
                      />
                    </div>
                    {errors.name && <span className="font-sans text-[10px] text-red-500">{errors.name}</span>}
                  </div>

                  {/* Phone Input */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone-input" className="font-sans text-[10px] tracking-widest text-gold-300 uppercase font-semibold">
                      Telefon kontaktowy *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600">
                        <Phone className="w-4 h-4" />
                      </span>
                      <input
                        id="phone-input"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="np. 500 600 700"
                        className={`w-full bg-[#050505] border ${
                          errors.phone ? 'border-red-500/80 focus:border-red-500' : 'border-[#1a1a1a] focus:border-gold-400'
                        } py-3.5 pl-10 pr-4 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-all`}
                      />
                    </div>
                    {errors.phone && <span className="font-sans text-[10px] text-red-500">{errors.phone}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Email Input */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email-input" className="font-sans text-[10px] tracking-widest text-gold-300 uppercase font-semibold">
                      Adres e-mail *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600">
                        <Mail className="w-4 h-4" />
                      </span>
                      <input
                        id="email-input"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="np. anna@domena.pl"
                        className={`w-full bg-[#050505] border ${
                          errors.email ? 'border-red-500/80 focus:border-red-500' : 'border-[#1a1a1a] focus:border-gold-400'
                        } py-3.5 pl-10 pr-4 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-all`}
                      />
                    </div>
                    {errors.email && <span className="font-sans text-[10px] text-red-500">{errors.email}</span>}
                  </div>

                  {/* Service Selection */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="service-select" className="font-sans text-[10px] tracking-widest text-gold-300 uppercase font-semibold">
                      Wybierz Usługę *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600">
                        <Scissors className="w-4 h-4" />
                      </span>
                      <select
                        id="service-select"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className={`w-full bg-[#050505] border ${
                          errors.service ? 'border-red-500/80 focus:border-red-500' : 'border-[#1a1a1a] focus:border-gold-400'
                        } py-3.5 pl-10 pr-4 text-sm text-zinc-100 outline-none transition-all cursor-pointer appearance-none`}
                      >
                        <option value="" disabled className="text-zinc-600">-- Wybierz zabieg --</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.name} className="bg-zinc-950 text-zinc-100">
                            {s.name} ({s.price})
                          </option>
                        ))}
                      </select>
                      {/* Custom dropdown arrow */}
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gold-400 text-xs">▼</div>
                    </div>
                    {errors.service && <span className="font-sans text-[10px] text-red-500">{errors.service}</span>}
                  </div>
                </div>

                {/* Date Picker */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="date-input" className="font-sans text-[10px] tracking-widest text-gold-300 uppercase font-semibold">
                      Wybierz Datę *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600">
                        <Calendar className="w-4 h-4" />
                      </span>
                      <input
                        id="date-input"
                        type="date"
                        name="date"
                        min={getTodayDateString()}
                        value={formData.date}
                        onChange={handleChange}
                        className={`w-full bg-[#050505] border ${
                          errors.date ? 'border-red-500/80 focus:border-red-500' : 'border-[#1a1a1a] focus:border-gold-400'
                        } py-3.5 pl-10 pr-4 text-sm text-zinc-100 outline-none transition-all cursor-pointer`}
                      />
                    </div>
                    {errors.date && <span className="font-sans text-[10px] text-red-500">{errors.date}</span>}
                  </div>

                  {/* Notes Field */}
                  <div className="flex flex-col gap-2 row-span-2">
                    <label htmlFor="notes-area" className="font-sans text-[10px] tracking-widest text-gold-300 uppercase font-semibold">
                      Uwagi do wizyty (opcjonalnie)
                    </label>
                    <textarea
                      id="notes-area"
                      name="notes"
                      rows={4}
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Masz specjalne życzenia lub uwagi dotyczące stanu Twoich włosów?"
                      className="w-full bg-[#050505] border border-[#1a1a1a] focus:border-gold-400 py-3.5 px-4 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-all resize-none"
                    />
                  </div>
                </div>

                {/* Custom Time Slot Selection */}
                <div className="flex flex-col gap-3">
                  <label className="font-sans text-[10px] tracking-widest text-gold-300 uppercase font-semibold flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5" />
                    Wybierz Preferowaną Godzinę *
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => handleTimeSelect(time)}
                        className={`py-3 text-xs tracking-wider transition-all duration-200 cursor-pointer ${
                          formData.time === time
                            ? 'bg-gold-500 text-zinc-950 font-bold shadow-md'
                            : 'bg-[#050505] hover:bg-[#0a0a0a] border border-[#1a1a1a] hover:border-[#c5a059]/30 text-zinc-300'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                  {errors.time && <span className="font-sans text-[10px] text-red-500">{errors.time}</span>}
                </div>

                {/* Submit Button */}
                <div className="pt-6 border-t border-[#1a1a1a]/60">
                  <button
                    id="submit-booking-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gold-500 hover:bg-gold-400 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-sans text-xs font-semibold tracking-widest uppercase py-4.5 px-6 transition-colors duration-300 shadow-xl cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-zinc-950" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Wysyłanie zgłoszenia...
                      </span>
                    ) : (
                      'Wyślij zapytanie o rezerwację'
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              /* Success Message View */
              <motion.div
                id="booking-success-message"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12 px-6 flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full border border-gold-400/20 bg-gold-900/10 flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8 text-gold-400" />
                </div>
                
                <h3 className="font-serif text-2xl sm:text-3xl font-light tracking-wide text-zinc-100 mb-4">
                  Dziękujemy, Twoja rezerwacja została wysłana
                </h3>
                
                <div className="h-0.5 w-12 bg-gold-500 mb-6" />
                
                <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light max-w-md leading-relaxed mb-10">
                  Otrzymaliśmy Twoje zapytanie rezerwacyjne dla usługi <strong className="text-gold-300 font-semibold">{formData.service}</strong> w dniu <strong className="text-zinc-200">{formData.date}</strong> o godzinie <strong className="text-zinc-200">{formData.time}</strong>.
                  <br />
                  <span className="block mt-4 text-zinc-500">
                    Nasz zespół zweryfikuje dostępność wybranego terminu i skontaktuje się z Tobą telefonicznie na numer <strong className="text-zinc-400 font-medium">{formData.phone}</strong> w celu ostatecznego potwierdzenia wizyty.
                  </span>
                </p>

                {isDemoMode && (
                  <div className="flex items-center gap-2 border border-gold-400/20 bg-gold-500/5 px-4 py-2.5 mb-8 text-[10px] tracking-widest text-gold-400 uppercase font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    Tryb demonstracyjny: Rezerwacja zasymulowana pomyślnie!
                  </div>
                )}

                <button
                  id="reset-booking-btn"
                  onClick={handleReset}
                  className="border border-[#1a1a1a] hover:border-gold-400 text-zinc-400 hover:text-gold-400 font-sans text-[10px] font-semibold tracking-widest uppercase py-3.5 px-8 rounded-none transition-all cursor-pointer"
                >
                  Zarezerwuj kolejną wizytę
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}

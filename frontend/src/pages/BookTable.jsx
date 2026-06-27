import React, { useState } from 'react';
import axios from 'axios';
import { Calendar, Users, Clock, Phone, Mail, User, Info, CheckCircle2 } from 'lucide-react';

const BookTable = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [notes, setNotes] = useState('');

  const [bookingResult, setBookingResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleBooking = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data } = await axios.post('/api/reservations', {
        name,
        email,
        phone,
        guests: Number(guests),
        date,
        time,
        notes
      });
      setBookingResult(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to complete booking. Please try again.');
    }
    setLoading(false);
  };

  const timeslots = [
    '11:30', '12:30', '13:30', '14:30', '18:00', '19:00', '20:00', '21:00', '22:00'
  ];

  if (bookingResult) {
    return (
      <div className="bg-dark-obsidian min-h-screen py-16 flex items-center justify-center text-center px-4">
        <div className="glass-panel max-w-md w-full rounded-3xl p-8 border border-yellow-500/20 shadow-2xl space-y-6">
          <div className="w-16 h-16 bg-green-500/20 border border-green-500/30 rounded-full flex items-center justify-center mx-auto text-green-400">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-2xl font-extrabold text-white font-display">Table Reserved!</h2>
            <p className="text-gray-400 text-xs leading-relaxed">
              Your table at CHEF EGG Bilimora has been successfully requested. We will send a confirmation shortly.
            </p>
          </div>

          <div className="bg-white/5 rounded-2xl p-4 text-left space-y-2.5 text-xs text-gray-300 border border-white/5">
            <p><strong className="text-gray-500">Booking ID:</strong> #{bookingResult._id.substring(bookingResult._id.length - 8).toUpperCase()}</p>
            <p><strong className="text-gray-500">Name:</strong> {bookingResult.name}</p>
            <p><strong className="text-gray-500">Guests:</strong> {bookingResult.guests} Persons</p>
            <p><strong className="text-gray-500">Schedule:</strong> {bookingResult.date} at {bookingResult.time}</p>
            <p><strong className="text-gray-500">Status:</strong> <span className="text-yellow-400 font-bold uppercase">{bookingResult.status}</span></p>
          </div>

          <button
            onClick={() => setBookingResult(null)}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-extrabold text-xs py-3 rounded-xl transition-all"
          >
            Book Another Table
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-dark-obsidian min-h-screen py-12 text-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Info Left */}
        <div className="space-y-6">
          <span className="text-xs uppercase tracking-widest text-yellow-400 font-bold">Indoor Luxury Dining</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-display leading-tight">
            Reserve Your Taste Sensation
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
            Ensure your spot at Bilimora’s premier egg restaurant. Select your guest count, date, and preferred time slot. We will prepare your table and presentation with utmost care.
          </p>

          <div className="space-y-4 pt-4 border-t border-white/5 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-yellow-400" />
              <span>Dine-in Capacity: 45 Persons max (Social distancing optimized)</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-yellow-400" />
              <span>Standard dining session duration: 90 Minutes</span>
            </div>
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
              <span>Note: Reservations are held for a maximum of 15 minutes past scheduled time before release.</span>
            </div>
          </div>
        </div>

        {/* Form Right */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-yellow-500/10 shadow-2xl">
          <form onSubmit={handleBooking} className="space-y-4">
            
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-xs text-gray-400 font-semibold block">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3.5 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-gray-400 font-semibold block">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
                  <input
                    type="tel"
                    placeholder="Mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3.5 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-gray-400 font-semibold block">Email ID</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3.5 w-4 h-4 text-gray-500" />
                  <input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3.5 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Guests & Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-gray-400 font-semibold block">Number of Guests</label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3.5 px-4 text-xs text-gray-300 focus:outline-none"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((g) => (
                    <option key={g} value={g} className="bg-dark-card text-white">{g} Persons</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-gray-400 font-semibold block">Preferred Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl py-3 px-4 text-xs text-gray-300 focus:outline-none"
                />
              </div>
            </div>

            {/* Time slot select */}
            <div className="space-y-1.5">
              <label className="text-xs text-gray-400 font-semibold block">Preferred Time Slot</label>
              <div className="grid grid-cols-3 gap-2">
                {timeslots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTime(slot)}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                      time === slot
                        ? 'bg-yellow-400 text-black border-yellow-400'
                        : 'bg-white/5 border-white/5 hover:border-white/10 text-gray-400'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-1.5">
              <label className="text-xs text-gray-400 font-semibold block">Special Requests (Optional)</label>
              <textarea
                placeholder="E.g. High chair for kids, candle light, birthday celebration..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="w-full bg-white/5 border border-white/10 focus:border-yellow-400 rounded-xl p-4 text-xs text-white placeholder-gray-500 focus:outline-none resize-none"
              />
            </div>

            {error && (
              <p className="text-red-400 text-xs font-bold text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-extrabold text-sm py-4 rounded-xl transition-all hover:scale-102 mt-2 shadow-lg shadow-yellow-400/10"
            >
              {loading ? 'Submitting Reservation...' : 'Complete Table Reservation'}
            </button>

          </form>
        </div>

      </div>
    </div>
  );
};

export default BookTable;

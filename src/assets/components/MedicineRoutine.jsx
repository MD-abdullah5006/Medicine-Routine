// MedicineRoutine.jsx
// Modern Vite + React component with beautiful Tailwind CSS styling

import React, { useState, useEffect } from 'react';

export default function MedicineRoutine({ initialMedicines }) {
  // initialMedicines: array of { id, timeLabel, medicine, dosage, when }
  const defaultMedicines = initialMedicines || [
    { id: 1, timeLabel: 'Morning (8:00 AM)', medicine: 'Digestion Tablet', dosage: '1 tablet', when: 'After Meal', taken: false },
    { id: 2, timeLabel: 'Afternoon (1:00 PM)', medicine: 'Syrup', dosage: '10 ml', when: 'After Meal', taken: false },
    { id: 3, timeLabel: 'Night (9:00 PM)', medicine: 'Digestion Tablet', dosage: '1 tablet', when: 'After Meal', taken: false },
  ];

  const [medicines, setMedicines] = useState(() => {
    try {
      const stored = window.localStorage.getItem('medRoutine_v1');
      return stored ? JSON.parse(stored) : defaultMedicines;
    } catch {
      return defaultMedicines;
    }
  });

  useEffect(() => {
    window.localStorage.setItem('medRoutine_v1', JSON.stringify(medicines));
  }, [medicines]);

  function toggleTaken(id) {
    setMedicines(prev => prev.map(m => m.id === id ? { ...m, taken: !m.taken } : m));
  }

  function markAllTaken() {
    setMedicines(prev => prev.map(m => ({ ...m, taken: true })));
  }

  function resetAll() {
    setMedicines(prev => prev.map(m => ({ ...m, taken: false })));
  }

  function addMedicine() {
    const timeLabel = prompt('Time label (e.g. Morning (8:00 AM))') || 'New';
    const medicine = prompt('Medicine name') || 'Medicine';
    const dosage = prompt('Dosage (e.g. 1 tablet / 10 ml)') || '-';
    const when = prompt('Before/After meal') || 'After Meal';
    setMedicines(prev => [...prev, { id: Date.now(), timeLabel, medicine, dosage, when, taken: false }]);
  }

  function removeMedicine(id) {
    if (!confirm('Remove this medicine?')) return;
    setMedicines(prev => prev.filter(m => m.id !== id));
  }

  function exportCSV() {
    const header = ['Time','Medicine','Dosage','When','Taken'];
    const rows = medicines.map(m => [m.timeLabel, m.medicine, m.dosage, m.when, m.taken ? 'Yes' : 'No']);
    const csv = [header, ...rows].map(r => r.map(cell => `"${String(cell).replace(/"/g,'""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'medicine_routine.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-6xl mx-auto p-6">
        {/* Modern Header with Gradient */}
        <header className="text-center mb-8">
          <div className="inline-block">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-2">
              💊 Medicine Routine
            </h1>
            <div className="h-1 w-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
          </div>
          <p className="text-gray-600 mt-4 text-lg">Manage your daily medicines with style. Track, organize, and never miss a dose.</p>
        </header>

        {/* Modern Action Buttons */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          <button 
            onClick={addMedicine} 
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center gap-2"
          >
            <span className="text-lg">+</span> Add Medicine
          </button>
          <button 
            onClick={markAllTaken} 
            className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center gap-2"
          >
            <span className="text-lg">✓</span> Mark All Taken
          </button>
          <button 
            onClick={resetAll} 
            className="px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center gap-2"
          >
            <span className="text-lg">↻</span> Reset All
          </button>
          <button 
            onClick={exportCSV} 
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center gap-2"
          >
            <span className="text-lg">📊</span> Export CSV
          </button>
          <button 
            onClick={() => window.print()} 
            className="px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 font-medium rounded-xl shadow-lg hover:shadow-xl hover:scale-105 hover:border-blue-400 transition-all duration-200 flex items-center gap-2"
          >
            <span className="text-lg">🖨️</span> Print
          </button>
        </div>

        {/* Modern Medicine Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {medicines.map(m => (
            <div key={m.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden">
              {/* Card Header with Time */}
              <div className={`p-4 ${m.taken ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-gradient-to-r from-blue-400 to-indigo-500'} text-white`}>
                <h3 className="font-bold text-lg">{m.timeLabel}</h3>
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium mt-2 ${m.taken ? 'bg-green-200 text-green-800' : 'bg-blue-200 text-blue-800'}`}>
                  {m.taken ? '✓ Completed' : '⏰ Pending'}
                </div>
              </div>
              
              {/* Card Content */}
              <div className="p-6">
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">Medicine</label>
                    <p className="text-lg font-semibold text-gray-900">{m.medicine}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">Dosage</label>
                      <p className="font-medium text-gray-700">{m.dosage}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500 uppercase tracking-wide">When</label>
                      <p className="font-medium text-gray-700">{m.when}</p>
                    </div>
                  </div>
                </div>
                
                {/* Enhanced Card Actions with Colored Buttons */}
                <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-100">
                  <label className="flex items-center cursor-pointer group hover:bg-green-50 p-2 rounded-lg transition-all duration-200">
                    <input 
                      type="checkbox" 
                      checked={!!m.taken} 
                      onChange={() => toggleTaken(m.id)} 
                      className="sr-only"
                    />
                    <div className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all duration-200 shadow-sm ${m.taken ? 'bg-gradient-to-r from-green-500 to-emerald-600 border-green-500 shadow-green-200' : 'border-gray-300 group-hover:border-green-400 group-hover:bg-green-50'}`}>
                      {m.taken && <span className="text-white text-sm font-bold">✓</span>}
                    </div>
                    <span className={`ml-3 font-medium transition-colors duration-200 ${m.taken ? 'text-green-700' : 'text-gray-700 group-hover:text-green-600'}`}>
                      {m.taken ? 'Taken ✓' : 'Mark as taken'}
                    </span>
                  </label>
                  
                  <button 
                    onClick={() => removeMedicine(m.id)} 
                    className="px-4 py-2 bg-gradient-to-r from-red-500 to-rose-600 text-white font-medium rounded-lg shadow-sm hover:shadow-md hover:from-red-600 hover:to-rose-700 transition-all duration-200 transform hover:scale-105 flex items-center gap-1"
                  >
                    <span>🗑️</span> Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {medicines.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">💊</div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">No medicines added yet</h3>
            <p className="text-gray-500 mb-6">Start by adding your first medicine to track your routine</p>
            <button 
              onClick={addMedicine}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
            >
              Add Your First Medicine
            </button>
          </div>
        )}

        {/* Modern Footer */}
        <footer className="mt-12 text-center">
          <div className="inline-block bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-2xl">⚠️</span>
              <strong className="text-lg font-bold text-gray-800">Important Notice</strong>
            </div>
            <p className="text-gray-600 max-w-2xl">
              Always follow your doctor's prescription. This tool is designed as a simple scheduler and organizer — 
              it is not intended to provide medical advice. Consult your healthcare provider for any medical concerns.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

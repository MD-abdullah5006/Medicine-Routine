const fs = require('fs');

let content = fs.readFileSync('src/assets/components/MedicineRoutine.jsx', 'utf8');

// Update the taken checkbox styling
content = content.replace(
  /<label className="flex items-center cursor-pointer group">/g,
  '<label className="flex items-center cursor-pointer group hover:bg-green-50 p-2 rounded-lg transition-all duration-200">'
);

// Update the checkbox div styling
content = content.replace(
  /className={\`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200 \$\{m\.taken \? 'bg-green-500 border-green-500' : 'border-gray-300 group-hover:border-green-400'\}\`}/g,
  'className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all duration-200 shadow-sm ${m.taken ? \'bg-gradient-to-r from-green-500 to-emerald-600 border-green-500 shadow-green-200\' : \'border-gray-300 group-hover:border-green-400 group-hover:bg-green-50\'}`}'
);

// Update the span text styling
content = content.replace(
  /<span className="ml-3 font-medium text-gray-700">/g,
  '<span className={`ml-3 font-medium transition-colors duration-200 ${m.taken ? \'text-green-700\' : \'text-gray-700 group-hover:text-green-600\'}`}>'
);

// Update the remove button styling
content = content.replace(
  /className="px-4 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200 font-medium"/g,
  'className="px-4 py-2 bg-gradient-to-r from-red-500 to-rose-600 text-white font-medium rounded-lg shadow-sm hover:shadow-md hover:from-red-600 hover:to-rose-700 transition-all duration-200 transform hover:scale-105"'
);

fs.writeFileSync('src/assets/components/MedicineRoutine.jsx', content);
console.log('Updated button colors successfully!');

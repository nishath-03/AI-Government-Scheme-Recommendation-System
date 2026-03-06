import React, { useState } from 'react';

export default function App() {
  const [income, setIncome] = useState('');
  const [result, setResult] = useState('');

  const findSchemes = () => {
    setResult(income ? 'Found 3 matching schemes!' : 'Please enter your income!');
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow mt-10">
      <h1 className="text-2xl font-bold text-blue-600 mb-4">SchemeSense AI</h1>
      <p className="text-gray-600 mb-4">Find government schemes for you.</p>
      <input 
        type="text" 
        value={income}
        onChange={(e) => setIncome(e.target.value)}
        placeholder="Annual Income" 
        className="w-full border p-2 mb-4 rounded" 
      />
      <button onClick={findSchemes} className="bg-blue-500 text-white p-2 rounded w-full">
        Find Schemes
      </button>
      <div className="mt-4 font-medium text-green-600">{result}</div>
    </div>
  );
}

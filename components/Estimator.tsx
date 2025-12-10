import React, { useState, useMemo } from 'react';
import { PRICING_DATA } from '../constants';
import { EstimateCategory, EstimateItem } from '../types';

const Estimator: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<EstimateCategory>(EstimateCategory.PAINTING);
  const [items, setItems] = useState<EstimateItem[]>([]);
  
  // Form State
  const [selectedSubType, setSelectedSubType] = useState<string>('');
  const [inputValue, setInputValue] = useState<number | ''>('');

  const currentOptions = PRICING_DATA[activeCategory];

  const handleAddItem = () => {
    if (!selectedSubType || !inputValue || Number(inputValue) <= 0) return;

    const rateObj = currentOptions.find(opt => opt.id === selectedSubType);
    if (!rateObj) return;

    const newItem: EstimateItem = {
      category: activeCategory,
      subType: rateObj.name,
      areaOrCount: Number(inputValue),
      rate: rateObj.rate,
      total: Number(inputValue) * rateObj.rate
    };

    setItems([...items, newItem]);
    setInputValue('');
    setSelectedSubType('');
  };

  const handleRemoveItem = (index: number) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  };

  const grandTotal = useMemo(() => items.reduce((acc, item) => acc + item.total, 0), [items]);

  return (
    <section id="estimator" className="py-20 bg-brand-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-brand-800 mb-4">Smart Cost Estimator</h2>
          <p className="text-brand-600">Get a quick, transparent estimate for your renovation project in Nepal.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row">
          {/* Left Panel: Calculator Controls */}
          <div className="lg:w-1/2 p-8 border-r border-brand-100">
            {/* Tabs */}
            <div className="flex space-x-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
              {Object.values(EstimateCategory).map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setSelectedSubType(''); setInputValue(''); }}
                  className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeCategory === cat 
                    ? 'bg-brand-600 text-white' 
                    : 'bg-brand-100 text-brand-600 hover:bg-brand-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-brand-700 mb-2">Select Type</label>
                <select
                  value={selectedSubType}
                  onChange={(e) => setSelectedSubType(e.target.value)}
                  className="w-full p-3 border border-brand-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none bg-white text-brand-800"
                >
                  <option value="">-- Choose Option --</option>
                  {currentOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.name} - Rs. {opt.rate}/{opt.unit}
                    </option>
                  ))}
                </select>
                {selectedSubType && (
                   <p className="text-xs text-brand-500 mt-1">
                     {currentOptions.find(o => o.id === selectedSubType)?.description}
                   </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-700 mb-2">
                  {activeCategory === EstimateCategory.FURNITURE && !selectedSubType.includes('Kitchen') && !selectedSubType.includes('Wardrobe') ? 'Quantity (Units)' : 'Area (Sq.ft)'}
                </label>
                <input
                  type="number"
                  min="1"
                  value={inputValue}
                  onChange={(e) => setInputValue(Number(e.target.value))}
                  placeholder="Enter value"
                  className="w-full p-3 border border-brand-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none"
                />
              </div>

              <button
                onClick={handleAddItem}
                disabled={!selectedSubType || !inputValue}
                className="w-full bg-accent-500 text-white py-3 rounded-lg font-semibold hover:bg-accent-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add to Estimate
              </button>
            </div>
          </div>

          {/* Right Panel: Summary */}
          <div className="lg:w-1/2 p-8 bg-brand-50 flex flex-col">
            <h3 className="text-xl font-serif font-bold text-brand-800 mb-6 flex items-center">
              <i className="fas fa-receipt mr-3 text-brand-500"></i>
              Estimate Summary
            </h3>

            <div className="flex-grow overflow-y-auto max-h-[400px] pr-2 space-y-3">
              {items.length === 0 ? (
                <div className="text-center text-brand-400 py-10 italic">
                  No items added yet. Start by selecting a category.
                </div>
              ) : (
                items.map((item, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-lg shadow-sm border border-brand-100 flex justify-between items-center group">
                    <div>
                      <h4 className="font-semibold text-brand-800 text-sm">{item.subType}</h4>
                      <p className="text-xs text-brand-500">{item.category} • {item.areaOrCount} units @ Rs. {item.rate}</p>
                    </div>
                    <div className="flex items-center">
                      <span className="font-bold text-brand-700 mr-4">Rs. {item.total.toLocaleString()}</span>
                      <button 
                        onClick={() => handleRemoveItem(idx)}
                        className="text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-6 pt-6 border-t border-brand-200">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-sm text-brand-500">Total Estimated Cost</p>
                  <p className="text-xs text-brand-400 mt-1">*Approximate values only (NPR).</p>
                </div>
                <div className="text-3xl font-bold text-accent-600">
                  Rs. {grandTotal.toLocaleString()}
                </div>
              </div>
              <button 
                className="w-full mt-4 bg-brand-800 text-white py-3 rounded-lg font-medium hover:bg-brand-900 transition-colors"
                onClick={() => alert("Thank you! Our team will contact you shortly with a detailed quotation.")}
                disabled={items.length === 0}
              >
                Request Official Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Estimator;
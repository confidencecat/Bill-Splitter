import React, { useState, useEffect } from 'react';
import { Person } from '../types';

interface InputBarProps {
  people: Person[];
  onAddItem: (name: string, price: number, sharedBy: string[]) => void;
}

const InputBar: React.FC<InputBarProps> = ({ people, onAddItem }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [selectedPeople, setSelectedPeople] = useState<string[]>([]);

  // Default select all people when component mounts or people change
  useEffect(() => {
    setSelectedPeople(people.map(p => p.id));
  }, [people.length]);

  const togglePerson = (id: string) => {
    setSelectedPeople(prev => 
      prev.includes(id) 
        ? prev.filter(pId => pId !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedPeople.length === people.length) {
      setSelectedPeople([]);
    } else {
      setSelectedPeople(people.map(p => p.id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numPrice = parseInt(price.replace(/,/g, ''), 10);
    
    if (!name.trim() || isNaN(numPrice) || numPrice <= 0 || selectedPeople.length === 0) {
      return;
    }

    onAddItem(name, numPrice, selectedPeople);
    
    // Reset fields
    setName('');
    setPrice('');
    setSelectedPeople(people.map(p => p.id)); // Reset selection back to all
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:p-4 pointer-events-none">
      <div className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md border border-slate-200 shadow-2xl rounded-2xl p-3 md:p-6 transition-all ring-1 ring-slate-900/5 pointer-events-auto">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 md:gap-4">
          
          {/* Inputs Row */}
          <div className="flex flex-row gap-2 md:gap-3">
            <div className="flex-1 min-w-0">
              <label htmlFor="item-name" className="sr-only md:not-sr-only md:block text-xs font-semibold text-slate-500 mb-1 ml-1">상품 이름</label>
              <input
                id="item-name"
                type="text"
                enterKeyHint="next"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="상품 (예: 삼겹살)"
                className="w-full px-3 py-2.5 md:px-4 md:py-3 text-base bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors text-slate-900 placeholder-slate-400"
              />
            </div>
            
            <div className="w-32 md:w-48 flex-shrink-0">
              <label htmlFor="item-price" className="sr-only md:not-sr-only md:block text-xs font-semibold text-slate-500 mb-1 ml-1">가격 (₩)</label>
              <input
                id="item-price"
                type="number"
                inputMode="numeric"
                enterKeyHint="done"
                min="1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="가격 ₩"
                className="w-full px-3 py-2.5 md:px-4 md:py-3 text-base bg-slate-50 border border-slate-200 rounded-xl font-mono text-right focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-colors text-slate-900 placeholder-slate-400"
              />
            </div>

             <div className="hidden md:flex items-end">
                <button
                  type="submit"
                  disabled={!name || !price || selectedPeople.length === 0}
                  className="h-[50px] px-8 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-95"
                >
                  추가
                </button>
             </div>
          </div>

          {/* People Selection Row */}
          <div className="flex flex-row gap-2 md:gap-3 items-center">
             <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">분담<span className="hidden md:inline"> 대상</span>:</span>
                <button 
                  type="button" 
                  onClick={handleSelectAll}
                  className="text-xs text-indigo-500 hover:text-indigo-700 underline font-medium py-1 whitespace-nowrap"
                >
                  {selectedPeople.length === people.length ? '전체 해제' : '전체 선택'}
                </button>
             </div>

             <div className="flex gap-2 flex-1 min-w-0 overflow-x-auto no-scrollbar md:flex-wrap md:overflow-visible">
                {people.map(person => (
                  <button
                    key={person.id}
                    type="button"
                    onClick={() => togglePerson(person.id)}
                    className={`
                      flex-shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border
                      ${selectedPeople.includes(person.id)
                        ? 'bg-indigo-100 border-indigo-200 text-indigo-700 shadow-sm'
                        : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300'}
                    `}
                  >
                    {person.name}
                  </button>
                ))}
             </div>
          </div>

          {/* Mobile Submit Button (Visible only on small screens) */}
          <button
            type="submit"
            disabled={!name || !price || selectedPeople.length === 0}
            className="md:hidden w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-md transition-all active:scale-95"
          >
            추가하기
          </button>

        </form>
      </div>
    </div>
  );
};

export default InputBar;
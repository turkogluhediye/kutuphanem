import React, { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import { Edit2, Library, Plus, X, Trash2, Edit3, Settings2 } from 'lucide-react';

const Shelves = () => {
  const { shelves, books, addShelf, updateShelf, deleteShelf } = useDatabase();
  const [selectedShelfId, setSelectedShelfId] = useState<number | null>(null);
  
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newShelfName, setNewShelfName] = useState('');
  
  const [isGlobalEditMode, setIsGlobalEditMode] = useState(false);
  const [editingShelfId, setEditingShelfId] = useState<number | null>(null);
  const [editShelfName, setEditShelfName] = useState('');

  // Simulating standard ViewModel navigation logic as requested
  const setScreen = (screenType: string, params?: any) => {
    if (screenType === 'Screen.RafDetay') {
      console.log(`Navigating to RafDetay for shelf: ${params}`);
      setSelectedShelfId(params);
    }
  };

  const handleAddShelf = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newShelfName) return;
    
    const name = newShelfName.trim();
    const formattedName = name.startsWith('Raf ') ? name : `Raf ${name}`;
    addShelf(formattedName, 20); // Default capacity
    setIsAddDialogOpen(false);
    setNewShelfName('');
  };

  const handleSaveEdit = (id: number) => {
    if (editShelfName.trim()) {
      const name = editShelfName.trim();
      const formattedName = name.startsWith('Raf ') ? name : `Raf ${name}`;
      updateShelf(id, formattedName);
    }
    setEditingShelfId(null);
  };

  if (selectedShelfId) {
    const shelf = shelves.find(s => s.id === selectedShelfId);
    if (shelf) {
      return (
        <div className="flex-1 overflow-auto p-4 md:p-8">
           <button onClick={() => setSelectedShelfId(null)} className="mb-4 text-sm font-light text-brand-blue">
             &larr; Geri Dön
           </button>
           <h2 className="text-xl font-light text-brand-text mb-4">{shelf.name} Detayı</h2>
           <p className="text-sm font-light text-brand-text/70">Bu alan Raf Detayı (Screen.RafDetay) ekranıdır.</p>
        </div>
      );
    }
  }

  return (
    <div className="flex-1 overflow-auto p-4 md:p-8 space-y-4 relative pb-40">
      <div className="flex items-center justify-between pb-2 border-b border-brand-border">
        <h2 className="text-xl font-light text-brand-text">
          Raf Listesi
        </h2>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => {
              setIsGlobalEditMode(!isGlobalEditMode);
              setEditingShelfId(null);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-light transition-colors ${
              isGlobalEditMode 
                ? 'bg-brand-blue text-white hover:bg-brand-blue/90' 
                : 'bg-transparent text-brand-blue border border-brand-blue hover:bg-brand-blue/10'
            }`}
          >
            <Settings2 className="w-4 h-4 stroke-[1.5]" />
            Düzenle
          </button>
          <button 
            onClick={() => setIsAddDialogOpen(true)}
            className="flex items-center gap-1.5 bg-brand-blue text-white px-3 py-1.5 rounded-md text-sm font-light hover:bg-brand-blue/90 transition-colors"
          >
            <Plus className="w-4 h-4 stroke-[1.5]" />
            Raf Ekle
          </button>
        </div>
      </div>

      <div className="flex flex-col space-y-3">
        {[...shelves].sort((a, b) => a.name.localeCompare(b.name, 'tr')).map(shelf => {
          const shelfBookCount = books.filter(b => b.shelfId === shelf.id).length;
          const capacity = shelf.capacity || 20;
          const occupancyRate = Math.min((shelfBookCount / capacity) * 100, 100);

          return (
            <div 
              key={shelf.id} 
              onClick={() => {
                if (!isGlobalEditMode) {
                  setScreen('Screen.RafDetay', shelf.id);
                }
              }}
              className={`group flex flex-col bg-brand-green p-4 border border-brand-green/30 rounded-lg transition-all gap-4 ${
                !isGlobalEditMode ? 'hover:border-brand-green/50 hover:shadow-sm cursor-pointer' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="text-white/60 transition-colors shrink-0">
                    <Library className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  {editingShelfId === shelf.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        autoFocus
                        value={editShelfName}
                        onChange={e => setEditShelfName(e.target.value)}
                        onBlur={() => handleSaveEdit(shelf.id)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') handleSaveEdit(shelf.id);
                          if (e.key === 'Escape') setEditingShelfId(null);
                        }}
                        className="bg-white/20 text-white font-light px-2 py-1 rounded outline-none border border-white/30 text-sm"
                      />
                    </div>
                  ) : (
                    <div className="flex-1">
                      <div className="font-bold text-white text-2xl">
                        {shelf.name ? (shelf.name.startsWith('Raf ') ? shelf.name : `Raf ${shelf.name}`) : "İsimsiz Raf"}
                      </div>
                      <p className="text-sm font-light text-white">{shelfBookCount} / {capacity} Kitap</p>
                    </div>
                  )}
                </div>
                
                {isGlobalEditMode && (
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditShelfName(shelf.name);
                        setEditingShelfId(shelf.id);
                      }}
                      className="text-white/60 hover:text-white transition-colors"
                    >
                      <Edit3 className="w-4 h-4 stroke-[1.5]" />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteShelf(shelf.id);
                      }}
                      className="text-red-300 hover:text-red-100 transition-colors"
                    >
                      <Trash2 className="w-4 h-4 stroke-[1.5]" />
                    </button>
                  </div>
                )}
              </div>

              {/* Doluluk Oranı ProgressBar */}
              <div className="w-full bg-white/20 rounded-full h-1.5">
                <div 
                  className="bg-brand-blue h-1.5 rounded-full" 
                  style={{ width: `${occupancyRate}%` }}
                ></div>
              </div>
            </div>
          )
        })}
      </div>

      {isAddDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">
          <div className="bg-brand-surface border border-brand-border rounded-xl shadow-xl w-full max-w-sm p-6 relative">
            <button 
              onClick={() => setIsAddDialogOpen(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-brand-text transition-colors"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
            <h3 className="text-lg font-medium text-brand-text mb-4">Yeni Raf Ekle</h3>
            <form onSubmit={handleAddShelf} className="space-y-4">
              <div>
                <label className="block text-xs font-light text-brand-text/70 mb-1">Raf Adı / Numarası</label>
                <input 
                  type="text" 
                  value={newShelfName}
                  onChange={e => setNewShelfName(e.target.value.toUpperCase())}
                  className="w-full px-3 py-2 border border-brand-border rounded-lg bg-transparent text-brand-text text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue"
                  placeholder="Örn: A-1"
                  required
                />
              </div>
              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full bg-brand-blue text-white rounded-lg py-2 text-sm font-medium hover:bg-brand-blue/90 transition-colors"
                >
                  Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Shelves;

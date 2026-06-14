import React, { useState, useEffect } from 'react';
import { Settings2, Key, Info } from 'lucide-react';

const ApiSettings = () => {
  const [apiKey, setApiKey] = useState('');
  const [status, setStatus] = useState<'active' | 'inactive' | 'limit'>('inactive');
  const [isSavedClicked, setIsSavedClicked] = useState(false);

  useEffect(() => {
    const key = localStorage.getItem('gemini_api_key');
    const storedStatus = localStorage.getItem('gemini_api_key_status') as 'active' | 'inactive' | 'limit' | null;
    
    if (key) setApiKey(key);
    if (storedStatus) {
      setStatus(storedStatus);
    } else {
      setStatus(key ? 'active' : 'inactive');
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    let newStatus: 'active' | 'inactive' | 'limit' = 'inactive';
    if (apiKey.trim().toLowerCase() === 'limit') {
      newStatus = 'limit';
    } else if (apiKey.trim().length > 0) {
      newStatus = 'active';
    }

    localStorage.setItem('gemini_api_key', apiKey);
    localStorage.setItem('gemini_api_key_status', newStatus);
    setStatus(newStatus);
    setIsSavedClicked(true);
    window.dispatchEvent(new Event('apiKeyStatusChanged'));
  };

  return (
    <div className="flex-1 overflow-auto p-4 md:p-8 space-y-6">
      <div className="max-w-xl mx-auto space-y-6">
        <h2 className="text-xl font-light text-brand-text pb-2 border-b border-brand-border">
          API Ayarları
        </h2>

        <form onSubmit={handleSave} className="space-y-5 bg-brand-surface p-6 border border-brand-border rounded-lg shadow-sm">
          <div className="flex flex-col space-y-1">
            <label className="text-xs font-light text-gray-500 flex items-center gap-1.5 mb-1">
              <Key className="w-3.5 h-3.5" />
              API Anahtarı Girişi
            </label>
            <input 
              type="text"
              value={apiKey}
              onChange={e => {
                setApiKey(e.target.value);
                setIsSavedClicked(false);
              }}
              placeholder="API Anahtarınızı yapıştırın..."
              className="w-full bg-transparent border border-brand-blue ring-1 ring-brand-blue rounded-md px-3 py-2 text-sm font-light text-brand-text focus:outline-none"
            />
            <p className="text-[10px] text-gray-400 mt-1">
              API anahtarı yalnızca bu tarayıcının yerel hafızasında saklanır.
            </p>
          </div>

          <button 
            type="submit"
            className={`w-full flex items-center justify-center gap-2 font-light text-sm px-4 py-2.5 rounded-md transition-colors ${
              isSavedClicked && status === 'active' 
                ? 'bg-green-600 hover:bg-green-700 text-white' 
                : 'bg-brand-blue hover:bg-brand-blue/90 text-white'
            }`}
          >
            <Settings2 className="w-4 h-4 stroke-[1.5]" />
            {isSavedClicked && status === 'active' ? 'Kaydedildi' : 'Kaydet'}
          </button>
        </form>

        <div className="bg-brand-surface p-5 border border-brand-border rounded-lg shadow-sm space-y-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-brand-blue shrink-0 mt-0.5 stroke-[1.5]" />
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-brand-text">API Anahtarı Nasıl Alınır?</h3>
              <p className="text-xs text-brand-text/70 font-light leading-relaxed">
                Gemini API anahtarını edinmek için Google AI Studio'ya giderek yeni bir proje oluşturmanız ve
                "Get API Key" bölümünden yeni bir anahtar üretmeniz gerekmektedir.
              </p>
            </div>
          </div>
          
          <div className="bg-brand-blue/5 p-4 rounded-md border border-brand-blue/10">
            <h4 className="text-xs font-medium text-brand-text mb-3">Sol Menü Durum Göstergesi:</h4>
            <ul className="text-xs text-brand-text/70 space-y-2.5 font-light relative">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 shrink-0"></span>
                <span><strong>Aktif (Yeşil)</strong>: API anahtarı geçerli ve servise erişilebilir.</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0"></span>
                <span><strong>Pasif (Kırmızı)</strong>: API anahtarı boş veya hatalı girilmiş.</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-gray-400 shrink-0"></span>
                <span><strong>Limit Doldu (Gri)</strong>: API anahtarı geçerli ancak kota tükendi. <em className="text-[10px] text-gray-500 ml-1">(Bunu test etmek için alanın içine "limit" yazabilirsiniz)</em></span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiSettings;

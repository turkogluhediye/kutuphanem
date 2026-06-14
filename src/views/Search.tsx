import React, { useState, useMemo } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import { Book as BookIcon } from 'lucide-react';

function levenshtein(s: string, t: string): number {
  if (!s.length) return t.length;
  if (!t.length) return s.length;
  const arr: number[][] = [];
  for (let i = 0; i <= t.length; i++) {
    arr[i] = [i];
    for (let j = 1; j <= s.length; j++) {
      arr[i][j] =
        i === 0
          ? j
          : Math.min(
              arr[i - 1][j] + 1,
              arr[i][j - 1] + 1,
              arr[i - 1][j - 1] + (s[j - 1] === t[i - 1] ? 0 : 1)
            );
    }
  }
  return arr[t.length][s.length];
}

function isFuzzyMatch(query: string, text: string): boolean {
  if (!query) return false;
  
  const q = query.toLowerCase().trim();
  const t = text.toLowerCase();
  
  if (q.length < 3) return false;

  if (t.includes(q)) return true;

  if (q.length === 3) {
    return false; 
  }

  // 1 veya 2 harf hatasını tolere et (Levenshtein mesafesi <= 2)
  for (let len = q.length - 1; len <= q.length + 1; len++) {
    if (len < 3 || len > t.length) continue;
    for (let i = 0; i <= t.length - len; i++) {
      const window = t.substring(i, i + len);
      if (levenshtein(q, window) <= 2) {
        return true;
      }
    }
  }
  
  return false;
}

const Search = () => {
  const { books, shelves } = useDatabase();
  const [query, setQuery] = useState('');

  const activeBooks = books.filter(b => !b.isDischarged);
  
  const searchResults = useMemo(() => {
    // Hem yazarken otomatik arasın (query üzerinden), hem de butona basılınca tetiklenebilsin.
    // Ancak her harf değişiminde otomatik fuzzy çalışması isteniyor (gerçek zamanlı).
    if (!query.trim()) return [];
    
    return activeBooks.filter(b => 
      isFuzzyMatch(query, b.title) || 
      (b.author && isFuzzyMatch(query, b.author))
    );
  }, [query, activeBooks]);

  return (
    <div className="flex-1 overflow-auto p-4 md:p-8 space-y-6 pb-40">
      <h2 className="text-xl font-light text-brand-text pb-2 border-b border-brand-border">
        Kitap Ara
      </h2>
      
      <div className="flex max-w-xl gap-2">
        <input 
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Kitap veya yazar adı ile ara..."
          className="flex-1 bg-brand-surface border border-brand-border rounded-md px-4 py-2.5 text-sm font-light text-brand-text focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-colors"
        />
        <button
          onClick={() => { /* zaten yazarken filter oluyor, ekstra bir manual işleme gerek yok */ }}
          className="px-6 py-2.5 bg-brand-blue text-white rounded-md text-sm font-light hover:bg-brand-blue/90 transition-colors"
        >
          Ara
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {searchResults.map(book => {
          const shelf = shelves.find(s => s.id === book.shelfId);
          return (
            <div key={book.id} className="relative group bg-brand-green p-2.5 border border-brand-green/30 rounded-lg shadow-sm flex items-start justify-between gap-3 transition-colors hover:border-brand-green/50">
              <div className="flex items-start gap-3 flex-1">
                <div className="mt-0.5 text-white/60">
                  <BookIcon className="w-4 h-4 stroke-[1.5]" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-light text-white truncate text-[11.5px]" title={book.title}>{book.title}</h4>
                  <p className="text-[11.2px] font-light text-white/80 truncate mt-0.5">{book.author || 'Yazar Belirtilmemiş'}</p>
                  <div className="mt-1.5 flex items-center flex-wrap gap-1.5 text-[8px] font-light">
                    <div className="flex gap-1.5">
                      <span className="bg-sky-500/30 text-white px-1.5 py-0.5 rounded border border-sky-500/30">
                        Raf: {shelf?.name || 'Bilinmiyor'}
                      </span>
                      <span className="bg-sky-500/30 text-white px-1.5 py-0.5 rounded border border-sky-500/30">
                        No: {book.sequenceNumber}
                      </span>
                    </div>
                    {book.isBorrowed ? (
                      <span className="bg-sky-500/30 text-white border border-sky-500/30 px-1.5 py-0.5 rounded">Ödünçte</span>
                    ) : (
                      <span className="bg-sky-500/30 text-white border border-sky-500/30 px-1.5 py-0.5 rounded">Rafta</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {query.trim() !== '' && searchResults.length === 0 && (
          <p className="text-sm font-light text-gray-500 pt-4">Sonuç bulunamadı.</p>
        )}
      </div>
    </div>
  );
};

export default Search;

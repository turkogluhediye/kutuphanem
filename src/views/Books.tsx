import React, { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import { Book as BookIcon, Settings2, Trash2, Edit3, Download } from 'lucide-react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import html2canvas from 'html2canvas';

const Books = () => {
  const { books, shelves, updateBook, deleteBook } = useDatabase();
  
  const [isGlobalEditMode, setIsGlobalEditMode] = useState(false);
  const [editingBookId, setEditingBookId] = useState<number | null>(null);
  const [editBookTitle, setEditBookTitle] = useState('');

  // Sadece düşümü yapılmamış kitapları göster
  const activeBooks = books.filter(b => !b.isDischarged);

  // --- KESİN KİLİTLİ DIŞA AKTARMA KODU BAŞLANGIÇ ---
  // Excel ve PDF dışa aktarma fonksiyonları (exportToExcel, exportToPDF) 
  // Türkçe karakter ve harf aralığı düzenlemeleri nedeniyle KESİNLİKLE DEĞİŞTİRİLEMEZ.
  
  const exportToExcel = () => {
    const data = books.map(book => {
      const shelf = shelves.find(s => s.id === book.shelfId);
      return {
        'Kitap Adı': book.title,
        'Yazar': book.author || 'Belirtilmemiş',
        'Raf': shelf?.name || 'Bilinmiyor',
        'No': book.sequenceNumber,
        'Durum': book.isBorrowed ? 'Ödünçte' : (book.isDischarged ? 'Düşümü Yapılmış' : 'Rafta')
      };
    });
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Kitap Listesi');
    XLSX.writeFile(wb, 'Kitap_Listesi.xlsx');
  };

  const exportToPDF = async () => {
    // PDF çıktısı için geçici bir HTML yapısı oluşturuyoruz
    // Bu sayede tarayıcının font desteğini kullanarak Türkçe karakter sorununu (İ, ş, ğ, ç vb.) tamamen çözüyoruz.
    const printContainer = document.createElement('div');
    printContainer.style.position = 'absolute';
    printContainer.style.left = '-9999px';
    printContainer.style.top = '0';
    printContainer.style.width = '210mm'; // A4 genişliği
    printContainer.style.padding = '20mm';
    printContainer.style.backgroundColor = 'white';
    
    // HTML içeriğini oluşturuyoruz (Tailwind sınıfları yerine inline style kullanıyoruz garanti olması için)
    printContainer.innerHTML = `
      <div style="font-family: Arial, sans-serif; color: #333;">
        <h1 style="font-size: 20pt; margin-bottom: 20pt; color: #2c3e50; border-bottom: 2pt solid #2980b9; padding-bottom: 10pt;">
          Kitap Listesi
        </h1>
        <table style="width: 100%; border-collapse: collapse; font-size: 10pt;">
          <thead>
            <tr style="background-color: #2980b9; color: white;">
              <th style="border: 1pt solid #bdc3c7; padding: 10pt; text-align: left;">Kitap Adı</th>
              <th style="border: 1pt solid #bdc3c7; padding: 10pt; text-align: left;">Yazar</th>
              <th style="border: 1pt solid #bdc3c7; padding: 10pt; text-align: left;">Raf</th>
              <th style="border: 1pt solid #bdc3c7; padding: 10pt; text-align: left;">No</th>
              <th style="border: 1pt solid #bdc3c7; padding: 10pt; text-align: left;">Durum</th>
            </tr>
          </thead>
          <tbody>
            ${activeBooks.map((book, idx) => {
              const shelf = shelves.find(s => s.id === book.shelfId);
              return `
                <tr style="background-color: ${idx % 2 === 0 ? '#f9f9f9' : 'white'};">
                  <td style="border: 1pt solid #bdc3c7; padding: 8pt;">${book.title}</td>
                  <td style="border: 1pt solid #bdc3c7; padding: 8pt;">${book.author || '-'}</td>
                  <td style="border: 1pt solid #bdc3c7; padding: 8pt;">${shelf?.name || '-'}</td>
                  <td style="border: 1pt solid #bdc3c7; padding: 8pt;">${book.sequenceNumber}</td>
                  <td style="border: 1pt solid #bdc3c7; padding: 8pt;">${book.isBorrowed ? 'Ödünçte' : 'Rafta'}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
        <div style="margin-top: 20pt; font-size: 8pt; color: #7f8c8d; text-align: right;">
          Oluşturulma Tarihi: ${new Date().toLocaleString('tr-TR')}
        </div>
      </div>
    `;
    
    document.body.appendChild(printContainer);
    
    try {
      // html2canvas ile DOM görüntüsünü yakalıyoruz
      const canvas = await html2canvas(printContainer, {
        scale: 3, // Yüksek çözünürlük için (baskı kalitesi)
        logging: false,
        useCORS: true,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      pdf.save('Kitap_Listesi.pdf');
    } catch (err) {
      console.error('PDF oluşturma hatası:', err);
      alert('PDF oluşturulurken bir hata oluştu.');
    } finally {
      document.body.removeChild(printContainer);
    }
  };
  // --- KESİN KİLİTLİ DIŞA AKTARMA KODU BİTİŞ ---

  const handleSaveEdit = (id: number) => {
    if (editBookTitle.trim()) {
      updateBook(id, { title: editBookTitle.trim() });
    }
    setEditingBookId(null);
  };

  return (
    <div className="flex-1 overflow-auto p-4 md:p-8 space-y-4 pb-[50vh]">
      <div className="flex items-center justify-between border-b border-brand-border pb-2">
        <h2 className="text-xl font-light text-brand-text">
          Kitap Listesi
        </h2>
        <div className="flex items-center gap-2">
          <button onClick={exportToExcel} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-light text-brand-green border border-brand-green hover:bg-brand-green/10 transition-colors">
            <Download className="w-4 h-4" /> Excel
          </button>
          <button onClick={exportToPDF} className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-light text-red-600 border border-red-600 hover:bg-red-50 transition-colors">
            <Download className="w-4 h-4" /> PDF
          </button>
          <button 
            onClick={() => {
              setIsGlobalEditMode(!isGlobalEditMode);
              setEditingBookId(null);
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
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {activeBooks.map(book => {
          const shelf = shelves.find(s => s.id === book.shelfId);
          return (
            <div key={book.id} className="relative group bg-brand-green p-2.5 border border-brand-green/30 rounded-lg shadow-sm flex items-start justify-between gap-3 transition-colors hover:border-brand-green/50">
              <div className="flex items-start gap-3 flex-1">
                <div className="mt-0.5 text-white/60">
                  <BookIcon className="w-4 h-4 stroke-[1.5]" />
                </div>
                <div className="flex-1 min-w-0">
                  {editingBookId === book.id ? (
                    <div className="mb-1">
                      <input
                        type="text"
                        autoFocus
                        value={editBookTitle}
                        onChange={e => setEditBookTitle(e.target.value)}
                        onBlur={() => handleSaveEdit(book.id)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') handleSaveEdit(book.id);
                          if (e.key === 'Escape') setEditingBookId(null);
                        }}
                        className="bg-white/20 text-white font-light px-2 py-1 rounded outline-none border border-white/30 text-[11.5px] w-full"
                      />
                    </div>
                  ) : (
                    <h4 className="font-light text-white truncate text-[11.5px]" title={book.title}>{book.title}</h4>
                  )}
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
              
              {isGlobalEditMode && (
                <div className="flex items-center gap-1 shrink-0 bg-brand-green border border-brand-green/30 pl-2 -mr-2">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditBookTitle(book.title);
                      setEditingBookId(book.id);
                    }}
                    className="text-white/60 hover:text-white transition-colors p-1"
                  >
                    <Edit3 className="w-4 h-4 stroke-[1.5]" />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm(`'${book.title}' kitabını silmek istediğinizden emin misiniz?`)) {
                        deleteBook(book.id);
                      }
                    }}
                    className="text-red-300 hover:text-red-100 transition-colors p-1"
                  >
                    <Trash2 className="w-4 h-4 stroke-[1.5]" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {activeBooks.length === 0 && (
        <p className="text-sm font-light text-gray-500">Henüz kitap bulunmuyor.</p>
      )}
    </div>
  );
};

export default Books;

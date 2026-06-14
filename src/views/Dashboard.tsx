import React from 'react';
import { useDatabase } from '../context/DatabaseContext';

const Dashboard = () => {
  const { books, shelves } = useDatabase();

  const totalBooks = books.length;
  const borrowedBooks = books.filter(b => b.isBorrowed).length;
  const totalShelves = shelves.length;
  
  return (
    <div className="flex-1 overflow-auto p-4 md:p-8 space-y-6 pb-40">
      <h2 className="text-xl font-light text-brand-text pb-2 border-b border-brand-border">
        Kütüphane Durumu
      </h2>
      
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Toplam Kitap" value={totalBooks} />
        <StatCard title="Ödünçteki" value={borrowedBooks} />
        <StatCard title="Raf Sayısı" value={totalShelves} />
      </section>
    </div>
  );
};

const StatCard = ({ title, value }: { title: string, value: number }) => (
  <div className="bg-brand-green p-6 rounded-lg border border-brand-green/30 flex flex-col items-start shadow-sm transition-colors">
    <p className="text-sm font-light text-white/80 mb-1">{title}</p>
    <p className="text-3xl font-light text-white">{value}</p>
  </div>
);

export default Dashboard;

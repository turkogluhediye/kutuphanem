import React, { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';

const AddMember = () => {
  const { addUser } = useDatabase();
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [phone, setPhone] = useState('');
  const [tcNo, setTcNo] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !surname || !phone) {
        alert('Lütfen zorunlu alanları doldurun.');
        return;
    }
    
    // Add phone number validation: starts with 0 and exactly 11 digits
    const phoneRegex = /^0\d{10}$/;
    if (!phoneRegex.test(phone)) {
        alert('Telefon numarası 0 ile başlamalı ve toplam 11 haneden oluşmalıdır (Örn: 05xxxxxxxxx).');
        return;
    }

    addUser({ name, surname, phone, tcNo: tcNo || undefined });
    alert('Üye başarıyla kaydedildi.');
    setName('');
    setSurname('');
    setPhone('');
    setTcNo('');
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-brand-surface rounded-lg shadow-sm border border-brand-green/30">
      <h2 className="text-xl font-medium mb-6">Üye Kayıt</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
            <label className="block text-sm font-medium text-brand-text">İsim *</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} required className="w-full px-4 py-2 border border-brand-blue rounded-lg" />
        </div>
        <div>
            <label className="block text-sm font-medium text-brand-text">Soyisim *</label>
            <input type="text" value={surname} onChange={e => setSurname(e.target.value)} required className="w-full px-4 py-2 border border-brand-blue rounded-lg" />
        </div>
        <div>
            <label className="block text-sm font-medium text-brand-text">Telefon Numarası *</label>
            <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} required className="w-full px-4 py-2 border border-brand-blue rounded-lg" />
        </div>
        <div>
            <label className="block text-sm font-medium text-brand-text">TC Kimlik Numarası (Opsiyonel)</label>
            <input type="text" value={tcNo} onChange={e => setTcNo(e.target.value)} className="w-full px-4 py-2 border border-brand-blue rounded-lg" />
        </div>
        <button type="submit" className="w-full py-2.5 bg-brand-blue text-white rounded-lg font-medium hover:bg-brand-blue/90">
            Kaydet
        </button>
      </form>
    </div>
  );
};

export default AddMember;

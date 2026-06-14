import React, { useState } from 'react';
import { useDatabase } from '../context/DatabaseContext';
import AddMember from './AddMember';

const MemberList = () => {
    const { users } = useDatabase();
    
    return (
        <div className="p-6 bg-brand-surface rounded-lg shadow-sm border border-brand-green/30">
            <h2 className="text-xl font-medium mb-6">Üye Listesi</h2>
            <div className="w-full overflow-x-auto">
                <div className="flex border-b border-brand-blue mb-4 pb-2 text-sm font-medium text-brand-text min-w-[600px]">
                    <div className="w-12">No</div>
                    <div className="flex-1">Adı Soyadı</div>
                    <div className="flex-1">Telefon No</div>
                    <div className="flex-1">TC Kimlik No</div>
                </div>
                {users.map((user, index) => (
                    <div key={user.id} className="flex border-b border-brand-green/10 py-3 text-sm text-brand-text min-w-[600px]">
                        <div className="w-12">{index + 1}</div>
                        <div className="flex-1">{user.name} {user.surname}</div>
                        <div className="flex-1">{user.phone}</div>
                        <div className="flex-1">{user.tcNo || '-'}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Members = () => {
    const [activeTab, setActiveTab] = useState<'kayit' | 'liste'>('kayit');
    
    return (
        <div className="p-6">
            <div className="flex gap-4 mb-6">
                <button 
                  onClick={() => setActiveTab('kayit')}
                  className={`px-4 py-2 rounded-lg font-medium ${activeTab === 'kayit' ? 'bg-brand-blue text-white' : 'bg-gray-200 text-brand-text'}`}
                >
                    Üye Kayıt
                </button>
                <button 
                  onClick={() => setActiveTab('liste')}
                  className={`px-4 py-2 rounded-lg font-medium ${activeTab === 'liste' ? 'bg-brand-blue text-white' : 'bg-gray-200 text-brand-text'}`}
                >
                    Üye Listesi
                </button>
            </div>
            
            {activeTab === 'kayit' ? <AddMember /> : <MemberList />}
        </div>
    );
};

export default Members;

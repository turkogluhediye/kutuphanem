import React, { useState, useEffect } from "react";
import { User, Bell, Palette, Globe, Shield, Smartphone } from "lucide-react";

type Tab = "user" | "notifications" | "theme";

const Settings = () => {
  const [activeTab, setActiveTab] = useState<Tab>("user");

  // States for User Tab
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // States for Notifications Tab
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);

  // States for Theme Tab
  const [theme, setTheme] = useState<"current" | "coffee">("current");

  // Load theme preference on mount to synchronize UI
  useEffect(() => {
    const savedTheme = localStorage.getItem("app_theme");
    if (savedTheme === "coffee") {
      setTheme("coffee");
    } else {
      setTheme("current");
    }
  }, []);

  const handleThemeChange = (newTheme: "current" | "coffee") => {
    setTheme(newTheme);
    localStorage.setItem("app_theme", newTheme);

    // Apply theme changes to document
    if (newTheme === "coffee") {
      document.documentElement.classList.add("theme-coffee");
    } else {
      document.documentElement.classList.remove("theme-coffee");
    }
  };

  const navItemClass = (tab: Tab) => `
    flex-1 flex items-center justify-center p-3 rounded-lg text-sm transition-colors font-light
    ${
      activeTab === tab
        ? "bg-brand-blue text-white"
        : "text-brand-text hover:bg-brand-blue/10"
    }
  `;

  return (
    <div className="flex flex-col h-full bg-brand-surface">
      <div className="p-6 border-b border-brand-border h-fit shrink-0">
        <h2 className="text-xl font-light text-brand-text">Ayarlar</h2>
        <p className="text-sm text-gray-500 font-light mt-1">
          Uygulama tercihlerinizi yapılandırın.
        </p>
      </div>

      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Settings Navigation */}
        <div className="w-full border-b border-brand-border p-4 flex gap-2 shrink-0">
          <button
            onClick={() => setActiveTab("user")}
            className={navItemClass("user")}
          >
            Kullanıcı
          </button>
          <button
            onClick={() => setActiveTab("notifications")}
            className={navItemClass("notifications")}
          >
            Bildirim
          </button>
          <button
            onClick={() => setActiveTab("theme")}
            className={navItemClass("theme")}
          >
            Tema
          </button>
        </div>

        {/* Settings Content */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-brand-surface/50">
          <div className="max-w-2xl mx-auto space-y-6">
            {activeTab === "user" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div>
                  <h3 className="text-lg font-medium text-brand-text mb-4">
                    Şifre Değiştirme
                  </h3>
                  <div className="space-y-4 bg-brand-surface p-6 rounded-xl border border-brand-border">
                    <div className="space-y-1.5">
                      <label className="text-sm font-light text-brand-text/70">
                        Mevcut Şifre
                      </label>
                      <input
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full px-3 py-2 border border-brand-border bg-transparent rounded-md text-sm focus:ring-1 focus:ring-brand-blue focus:outline-none"
                        placeholder="Mevcut şifrenizi girin"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-light text-brand-text/70">
                        Yeni Şifre
                      </label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full px-3 py-2 border border-brand-border bg-transparent rounded-md text-sm focus:ring-1 focus:ring-brand-blue focus:outline-none"
                        placeholder="Yeni şifrenizi girin"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-light text-brand-text/70">
                        Yeni Şifre (Tekrar)
                      </label>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full px-3 py-2 border border-brand-border bg-transparent rounded-md text-sm focus:ring-1 focus:ring-brand-blue focus:outline-none"
                        placeholder="Yeni şifrenizi tekrar girin"
                      />
                    </div>
                    <div className="pt-2">
                      <button className="flex items-center gap-2 bg-brand-blue text-white px-4 py-2 rounded-md text-sm font-light hover:bg-brand-blue/90 transition">
                        <Shield className="w-4 h-4 stroke-[1.5]" />
                        Şifreyi Güncelle
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div>
                  <h3 className="text-lg font-medium text-brand-text mb-4">
                    Bildirim Tercihleri
                  </h3>
                  <div className="space-y-0.5 bg-brand-surface rounded-xl border border-brand-border divide-y divide-brand-border overflow-hidden">
                    <div className="flex items-center justify-between p-4 bg-brand-surface hover:bg-brand-blue/5 transition-colors">
                      <div className="space-y-0.5 pr-4">
                        <p className="text-sm font-medium text-brand-text">
                          E-posta Bildirimleri
                        </p>
                        <p className="text-xs font-light text-brand-text/60">
                          Önemli güncellemeleri ve hesaba dair bilgilendirmeleri
                          e-posta ile al.
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer shrink-0">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={emailNotif}
                          onChange={(e) => setEmailNotif(e.target.checked)}
                        />
                        <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-brand-surface after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-brand-surface after:border-gray-400 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-blue"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-brand-surface hover:bg-brand-blue/5 transition-colors">
                      <div className="space-y-0.5 pr-4">
                        <p className="text-sm font-medium text-brand-text">
                          Anlık (Push) Bildirimler
                        </p>
                        <p className="text-xs font-light text-brand-text/60">
                          Uygulama içi ve tarayıcı kaynaklı anlık uyarıları al.
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer shrink-0">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={pushNotif}
                          onChange={(e) => setPushNotif(e.target.checked)}
                        />
                        <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-brand-surface after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-brand-surface after:border-gray-400 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-blue"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-brand-surface hover:bg-brand-blue/5 transition-colors">
                      <div className="space-y-0.5 pr-4">
                        <p className="text-sm font-medium text-brand-text">
                          SMS Bildirimleri
                        </p>
                        <p className="text-xs font-light text-brand-text/60">
                          Güvenlik ve acil durumlarda kısa mesaj al.
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer shrink-0">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={smsNotif}
                          onChange={(e) => setSmsNotif(e.target.checked)}
                        />
                        <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-brand-surface after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-brand-surface after:border-gray-400 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-blue"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "theme" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div>
                  <h3 className="text-lg font-medium text-brand-text mb-4">
                    Uygulama Görünümü
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => handleThemeChange("current")}
                      className={`text-left p-3 rounded-xl border-4 transition-all ${
                        theme === "current"
                          ? "border-brand-blue bg-brand-blue/5"
                          : "border-brand-border bg-brand-surface hover:bg-brand-surface/80"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-sm text-brand-text">
                          Mevcut Tasarım
                        </p>
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${theme === "current" ? "border-brand-blue text-brand-blue" : "border-gray-300 text-transparent"}`}
                        >
                          <div
                            className={`w-2.5 h-2.5 rounded-full ${theme === "current" ? "bg-brand-blue" : "bg-transparent"}`}
                          />
                        </div>
                      </div>
                      <div className="w-full h-16 rounded border border-gray-400 bg-brand-surface p-1.5 flex flex-col gap-1.5 shadow-sm">
                        <div className="w-1/4 h-1.5 rounded bg-brand-border" />
                        <div className="w-full flex-1 rounded bg-brand-surface flex flex-col items-center justify-center border border-brand-border">
                          <span className="text-[9px] font-medium text-brand-text/60">
                            Sade
                          </span>
                        </div>
                      </div>
                    </button>

                    <button
                      onClick={() => handleThemeChange("coffee")}
                      className={`text-left p-3 rounded-xl border-4 transition-all ${
                        theme === "coffee"
                          ? "border-[#8b7355] bg-[#8b7355]/10"
                          : "border-brand-border bg-brand-surface hover:bg-brand-surface/80"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-sm text-[#4a3623]">
                          Sütlü Kahve
                        </p>
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${theme === "coffee" ? "border-[#8b7355]" : "border-[#d4c3b3]"}`}
                        >
                          <div
                            className={`w-2 h-2 rounded-full ${theme === "coffee" ? "bg-[#8b7355]" : "bg-transparent"}`}
                          />
                        </div>
                      </div>
                      <div className="w-full h-16 rounded border border-[#BAA18D] bg-[#D3C2B4] p-1.5 flex flex-col gap-1.5 shadow-sm">
                        <div className="w-1/4 h-1.5 rounded bg-[#BAA18D]" />
                        <div className="w-full flex-1 rounded bg-[#D3C2B4] flex flex-col items-center justify-center border border-[#BAA18D]">
                          <span className="text-[9px] font-medium text-[#3E2723]/60">
                            Kahve
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

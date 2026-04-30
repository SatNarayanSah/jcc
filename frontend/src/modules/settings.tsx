"use client";

import React, { useEffect, useState } from "react";
import { Shield, Globe, Bell, Palette, Database, Save } from "lucide-react";
import { apiClient } from "@/lib/api";

export default function SettingsPage() {
  const [settings, setSettings] = useState<any>({});
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      setError(null);
      try {
        const s = await apiClient.getSettings();
        setSettings(s || {});
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to load settings");
      }
    };
    load();
  }, []);

  const save = async () => {
    setSaving(true);
    setError(null);
    try {
      const s = await apiClient.updateSettings(settings);
      setSettings(s || {});
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  const sections = [
    { name: "Profile", icon: Globe, desc: "Name, logo, and affiliation." },
    { name: "Security", icon: Shield, desc: "Password and permissions." },
    { name: "Alerts", icon: Bell, desc: "Email and SMS gateway." },
    { name: "Aesthetics", icon: Palette, desc: "Themes and fonts." },
    { name: "Data", icon: Database, desc: "Backup and audit logs." },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">
            System Settings
          </h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">
            Configure global college settings and preferences
          </p>
        </div>
        <button
          onClick={save}
          disabled={saving}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20 hover:scale-105 transition-all disabled:bg-gray-400 disabled:hover:scale-100"
        >
          <Save size={14} />
          Save
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-1 space-y-1">
          {sections.map((section, i) => (
            <div
              key={i}
              className={`p-3 rounded-xl cursor-pointer transition-all flex items-center gap-3 ${
                i === 0
                  ? "bg-white shadow-md text-primary"
                  : "text-gray-400 hover:text-gray-900 hover:bg-gray-100"
              }`}
            >
              <section.icon size={16} />
              <span className="font-black uppercase tracking-widest text-[10px]">
                {section.name}
              </span>
            </div>
          ))}
        </div>

        <div className="lg:col-span-3 bg-[var(--card)] p-6 rounded-xl border border-gray-100 shadow-sm space-y-8">
          <section className="space-y-6">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
              <div className="w-1.5 h-4 bg-secondary rounded-full"></div>
              College Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">
                  College Name (EN)
                </label>
                <input
                  type="text"
                  value={settings.collegeNameEn || ""}
                  onChange={(e) =>
                    setSettings((s: any) => ({ ...s, collegeNameEn: e.target.value }))
                  }
                  className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">
                  College Name (NP)
                </label>
                <input
                  type="text"
                  value={settings.collegeNameNp || ""}
                  onChange={(e) =>
                    setSettings((s: any) => ({ ...s, collegeNameNp: e.target.value }))
                  }
                  className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">
                  Reg Number
                </label>
                <input
                  type="text"
                  value={settings.regNumber || ""}
                  onChange={(e) =>
                    setSettings((s: any) => ({ ...s, regNumber: e.target.value }))
                  }
                  className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">
                  Affiliation
                </label>
                <input
                  type="text"
                  value={settings.affiliation || ""}
                  onChange={(e) =>
                    setSettings((s: any) => ({ ...s, affiliation: e.target.value }))
                  }
                  className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg font-bold text-gray-900 text-sm"
                />
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
              <div className="w-1.5 h-4 bg-primary rounded-full"></div>
              Raw Settings
            </h3>
            <pre className="text-[10px] font-bold text-gray-500 bg-[var(--background)] border border-gray-100 rounded-lg p-3 overflow-auto max-h-56">
              {JSON.stringify(settings, null, 2)}
            </pre>
          </section>
        </div>
      </div>

      {error && (
        <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">
          {error}
        </p>
      )}
    </div>
  );
}


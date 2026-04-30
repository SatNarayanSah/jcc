"use client";

import React, { useEffect, useState } from "react";
import DataTable from "@/components/DataTable";
import StatCard from "@/components/StatCard";
import { BookOpen, Plus, GraduationCap, Clock, Award } from "lucide-react";
import { apiClient, Program as ApiProgram } from "@/lib/api";

export default function AcademicsPage() {
  const [programs, setPrograms] = useState<ApiProgram[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newProgram, setNewProgram] = useState({
    name: "",
    code: "",
    faculty: "",
    durationYears: 4,
  });

  const load = async () => {
    setError(null);
    try {
      const data = await apiClient.getAcademicPrograms();
      setPrograms(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load programs");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const createProgram = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await apiClient.createAcademicProgram({
        name: newProgram.name.trim(),
        code: newProgram.code.trim(),
        faculty: newProgram.faculty.trim() || undefined,
        durationYears: Number(newProgram.durationYears),
      });
      setNewProgram({ name: "", code: "", faculty: "", durationYears: 4 });
      setShowForm(false);
      await load();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to create program");
    } finally {
      setSaving(false);
    }
  };

  const columns = [
    { header: "Program Name", accessor: "name" },
    { header: "Faculty", accessor: "faculty" },
    { header: "Duration", accessor: "durationYears", render: (row: any) => (row.durationYears ? `${row.durationYears} yrs` : "-") },
    { 
      header: "System", 
      accessor: "programType",
      render: (row: any) => (
        <span className="px-2 py-0.5 bg-gray-100/50 rounded-md text-[9px] font-black uppercase tracking-widest text-gray-600">
          {row.programType || "-"}
        </span>
      )
    },
    {
      header: "Action",
      accessor: "id",
      render: (row: any) => (
        <button className="text-secondary font-black uppercase tracking-widest text-[9px] hover:underline">View Subjects</button>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">Academic Setup</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">Configure faculties, programs, and courses</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20 hover:scale-105 transition-all">
          <Plus size={14} />
          New Program
        </button>
      </div>
      <button
        onClick={() => setShowForm((s) => !s)}
        className="text-xs font-bold uppercase tracking-widest text-primary"
      >
        {showForm ? "Hide Program Form" : "Add Program to Database"}
      </button>

      {showForm && (
        <form onSubmit={createProgram} className="bg-white border border-gray-200 rounded-xl p-4 grid md:grid-cols-5 gap-3">
          <input
            required
            placeholder="Program Name"
            value={newProgram.name}
            onChange={(e) => setNewProgram((p) => ({ ...p, name: e.target.value }))}
            className="px-3 py-2 bg-[var(--background)] rounded-lg"
          />
          <input
            required
            placeholder="Code (e.g. BIT)"
            value={newProgram.code}
            onChange={(e) => setNewProgram((p) => ({ ...p, code: e.target.value }))}
            className="px-3 py-2 bg-[var(--background)] rounded-lg"
          />
          <input
            placeholder="Faculty"
            value={newProgram.faculty}
            onChange={(e) => setNewProgram((p) => ({ ...p, faculty: e.target.value }))}
            className="px-3 py-2 bg-[var(--background)] rounded-lg"
          />
          <input
            type="number"
            min={1}
            max={8}
            value={newProgram.durationYears}
            onChange={(e) => setNewProgram((p) => ({ ...p, durationYears: Number(e.target.value) }))}
            className="px-3 py-2 bg-[var(--background)] rounded-lg"
          />
          <button
            type="submit"
            disabled={saving}
            className="bg-primary text-white rounded-lg font-bold text-xs uppercase tracking-widest disabled:bg-gray-400"
          >
            {saving ? "Saving..." : "Create"}
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Faculties" value="5" icon={GraduationCap} />
        <StatCard label="Programs" value={String(programs.length)} icon={BookOpen} />
        <StatCard label="Subjects" value="180" icon={Award} />
        <StatCard label="Periods" value="8" icon={Clock} />
      </div>

      <DataTable 
        title="Program Catalog"
        columns={columns}
        data={programs}
      />
      {error && <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">{error}</p>}
    </div>
  );
}

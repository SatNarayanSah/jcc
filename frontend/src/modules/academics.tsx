"use client";

import React, { useEffect, useState } from "react";
import DataTable from "@/components/DataTable";
import StatCard from "@/components/StatCard";
import { BookOpen, Plus, GraduationCap, Clock, Award, Calendar, Layers } from "lucide-react";
import { apiClient, Program as ApiProgram, AcademicYear, ClassEntity } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { Button, SelectionList, Card } from "@/components/ui";

type TabType = "programs" | "years" | "classes";

export default function AcademicsPage() {
  const [activeTab, setActiveTab] = useState<TabType>("programs");
  const [programs, setPrograms] = useState<ApiProgram[]>([]);
  const [years, setYears] = useState<AcademicYear[]>([]);
  const [classes, setClasses] = useState<ClassEntity[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  const [newProgram, setNewProgram] = useState({
    name: "",
    code: "",
    faculty: "Management",
    affiliation: "TU",
    durationYears: 4,
    totalSemesters: 8,
    programType: "semester"
  });

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [programsData, yearsData, classesData, coursesData] = await Promise.all([
        apiClient.getAcademicPrograms(),
        apiClient.getAcademicYears(),
        apiClient.getAcademicClasses(),
        apiClient.getAcademicCourses()
      ]);
      setPrograms(programsData);
      setYears(yearsData);
      setClasses(classesData);
      setCourses(coursesData);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load academic data");
    } finally {
      setLoading(false);
    }
  };

  const uniqueFaculties = Array.from(new Set(programs.map(p => p.faculty).filter(Boolean))).length;

  useEffect(() => {
    loadData();
  }, []);

  const createProgram = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await apiClient.createAcademicProgram({
        ...newProgram,
        name: newProgram.name.trim(),
        code: newProgram.code.trim(),
        durationYears: Number(newProgram.durationYears),
        totalSemesters: Number(newProgram.totalSemesters),
      } as any);
      setNewProgram({ 
        name: "", 
        code: "", 
        faculty: "Management", 
        affiliation: "TU", 
        durationYears: 4, 
        totalSemesters: 8,
        programType: "semester"
      });
      setShowForm(false);
      await loadData();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to create program");
    } finally {
      setSaving(false);
    }
  };

  const programColumns = [
    { header: "Code", accessor: "code", render: (row: any) => <span className="font-black text-primary">{row.code}</span> },
    { header: "Program Name", accessor: "name" },
    { header: "Faculty", accessor: "faculty" },
    { header: "Affiliation", accessor: "affiliation" },
    { header: "Duration", accessor: "durationYears", render: (row: any) => <span className="font-bold">{row.durationYears} Years</span> },
    { 
      header: "System", 
      accessor: "programType",
      render: (row: any) => (
        <span className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest ${row.programType === 'semester' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'}`}>
          {row.programType || "Semester"}
        </span>
      )
    },
    {
      header: "Action",
      accessor: "id",
      render: (row: any) => (
        <div className="flex items-center gap-2">
          <button className="text-secondary font-black uppercase tracking-widest text-[8px] hover:underline">Edit</button>
          <span className="text-gray-200">|</span>
          <button className="text-primary font-black uppercase tracking-widest text-[8px] hover:underline">Structure</button>
        </div>
      )
    }
  ];

  const yearColumns = [
    { header: "Year (BS)", accessor: "yearBS" },
    { header: "Year (AD)", accessor: "yearAD" },
    { header: "Start Date", accessor: "startDateBS" },
    { header: "End Date", accessor: "endDateBS" },
    { 
      header: "Status", 
      accessor: "isCurrent",
      render: (row: any) => (
        <span className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest ${row.isCurrent ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-400'}`}>
          {row.isCurrent ? "Current" : "Previous"}
        </span>
      )
    }
  ];

  const classColumns = [
    { header: "Class/Batch", accessor: "name", render: (row: any) => <span>{row.program?.code} - Year {row.year}</span> },
    { header: "Program", accessor: "program.name" },
    { header: "Section", accessor: "section" },
    { header: "Strength", accessor: "capacity", render: (row: any) => <span>{row.capacity || 40} Seats</span> },
    { header: "Teacher", accessor: "classTeacher.user.username", render: (row: any) => row.classTeacher?.user?.username || "Not Assigned" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-primary tracking-tight uppercase leading-none">Academic Setup</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mt-2">Manage Programs, Batches, and Academic Calendar</p>
        </div>
        <Button 
          onClick={() => setShowForm(!showForm)}
          className="uppercase tracking-widest text-[10px]"
          variant={showForm ? "ghost" : "primary"}
        >
          {showForm ? <Clock size={14} className="mr-2" /> : <Plus size={14} className="mr-2" />}
          {showForm ? "Cancel" : activeTab === "programs" ? "New Program" : activeTab === "years" ? "New Session" : "New Class"}
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 p-1 bg-gray-100/50 rounded-xl w-fit">
        {[
          { id: "programs", label: "Programs", icon: GraduationCap },
          { id: "years", label: "Academic Sessions", icon: Calendar },
          { id: "classes", label: "Classes & Batches", icon: Layers }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id as TabType); setShowForm(false); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === tab.id ? 'bg-white text-primary shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <tab.icon size={14} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Faculties" value={String(uniqueFaculties)} icon={GraduationCap} trend="Active departments" />
        <StatCard label="Programs" value={String(programs.length)} icon={Layers} trend="Degrees & Diplomas" />
        <StatCard label="Total Subjects" value={String(courses.length)} icon={BookOpen} color="text-blue-500" />
        <StatCard label="Current Session" value={years.find(y => y.isCurrent)?.yearBS || "None"} icon={Calendar} color="text-secondary" />
      </div>

      {/* Forms */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-[var(--card)] border border-gray-100 rounded-2xl p-6 shadow-xl shadow-gray-100/50"
          >
            <div className="flex items-center gap-3 mb-6">
               <div className="w-1.5 h-6 bg-secondary rounded-full"></div>
               <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest">
                 {activeTab === "programs" ? "Create New Program" : activeTab === "years" ? "Add Academic Session" : "Create New Class/Batch"}
               </h3>
            </div>
            
            {activeTab === "programs" && (
              <form onSubmit={createProgram} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Program Name</label>
                  <input
                    required
                    placeholder="e.g. Bachelor in Computer Application"
                    value={newProgram.name}
                    onChange={(e) => setNewProgram((p) => ({ ...p, name: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-[var(--background)] border border-gray-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/10 outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Program Code</label>
                  <input
                    required
            placeholder="Code (e.g. BIT)"
                    value={newProgram.code}
                    onChange={(e) => setNewProgram((p) => ({ ...p, code: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-[var(--background)] border border-gray-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/10 outline-none transition-all"
                  />
                </div>

                <SelectionList
                  label="Faculty"
                  value={newProgram.faculty}
                  options={[
                    { label: "Management", value: "Management" },
                    { label: "Science & Tech", value: "Science & Tech" },
                    { label: "Humanities", value: "Humanities" },
                    { label: "Education", value: "Education" },
                    { label: "Law", value: "Law" },
                  ]}
                  onChange={(val) => setNewProgram((p) => ({ ...p, faculty: String(val) }))}
                />

                <SelectionList
                  label="Affiliation"
                  value={newProgram.affiliation}
                  options={[
                    { label: "TU", value: "TU" },
                    { label: "PU", value: "PU" },
                    { label: "KU", value: "KU" },
                    { label: "NEB", value: "NEB" },
                    { label: "CTEVT", value: "CTEVT" },
                  ]}
                  onChange={(val) => setNewProgram((p) => ({ ...p, affiliation: String(val) }))}
                />

                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Duration (Years)</label>
                  <input
                    type="number"
                    min={1}
                    max={6}
                    value={newProgram.durationYears}
                    onChange={(e) => setNewProgram((p) => ({ ...p, durationYears: Number(e.target.value), totalSemesters: Number(e.target.value) * 2 }))}
                    className="w-full px-4 py-2.5 bg-[var(--background)] border border-gray-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/10 outline-none transition-all"
                  />
                </div>

                <SelectionList
                  label="System Type"
                  value={newProgram.programType}
                  options={[
                    { label: "Semester System", value: "semester" },
                    { label: "Annual System", value: "annual" },
                  ]}
                  onChange={(val) => setNewProgram((p) => ({ ...p, programType: String(val) }))}
                />

                <div className="md:col-span-1 lg:col-span-2 flex items-end">
                  <Button
                    type="submit"
                    isLoading={saving}
                    className="w-full uppercase tracking-widest text-[10px]"
                  >
                    Save Program
                  </Button>
                </div>
              </form>
            )}

            {activeTab === "years" && (
              <form 
                onSubmit={async (e) => {
                  e.preventDefault();
                  setSaving(true);
                  try {
                    const formData = new FormData(e.currentTarget);
                    await apiClient.createAcademicYear({
                      yearBS: formData.get("yearBS") as string,
                      yearAD: formData.get("yearAD") as string,
                      startDateBS: formData.get("startDateBS") as string,
                      endDateBS: formData.get("endDateBS") as string,
                      startDateAD: new Date(formData.get("startDateAD") as string),
                      endDateAD: new Date(formData.get("endDateAD") as string),
                      isCurrent: formData.get("isCurrent") === "true"
                    });
                    setShowForm(false);
                    await loadData();
                  } catch (e: any) {
                    setError(e.message);
                  } finally {
                    setSaving(false);
                  }
                }} 
                className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5"
              >
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Year (BS)</label>
                  <input name="yearBS" required placeholder="2081-82" className="w-full px-4 py-2.5 bg-[var(--background)] border border-gray-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/10 outline-none transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Year (AD)</label>
                  <input name="yearAD" required placeholder="2024-25" className="w-full px-4 py-2.5 bg-[var(--background)] border border-gray-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/10 outline-none transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Start Date (BS)</label>
                  <input name="startDateBS" required placeholder="2081-01-01" className="w-full px-4 py-2.5 bg-[var(--background)] border border-gray-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/10 outline-none transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">End Date (BS)</label>
                  <input name="endDateBS" required placeholder="2081-12-30" className="w-full px-4 py-2.5 bg-[var(--background)] border border-gray-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/10 outline-none transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Start Date (AD)</label>
                  <input name="startDateAD" type="date" required className="w-full px-4 py-2.5 bg-[var(--background)] border border-gray-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/10 outline-none transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">End Date (AD)</label>
                  <input name="endDateAD" type="date" required className="w-full px-4 py-2.5 bg-[var(--background)] border border-gray-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/10 outline-none transition-all" />
                </div>
                <div className="flex items-end">
                  <Button type="submit" isLoading={saving} className="w-full uppercase tracking-widest text-[10px]">
                    Create Session
                  </Button>
                </div>
              </form>
            )}

            {activeTab === "classes" && (
              <form 
                onSubmit={async (e) => {
                  e.preventDefault();
                  setSaving(true);
                  try {
                    const formData = new FormData(e.currentTarget);
                    await apiClient.createAcademicClass({
                      program: { id: formData.get("programId") as string } as any,
                      academicYear: { id: formData.get("academicYearId") as string } as any,
                      year: Number(formData.get("year")),
                      section: formData.get("section") as string,
                      capacity: Number(formData.get("capacity"))
                    });
                    setShowForm(false);
                    await loadData();
                  } catch (e: any) {
                    setError(e.message);
                  } finally {
                    setSaving(false);
                  }
                }}
                className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5"
              >
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Program</label>
                  <select name="programId" required className="w-full px-4 py-2.5 bg-[var(--background)] border border-gray-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/10 outline-none transition-all appearance-none">
                    {programs.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Academic Session</label>
                  <select name="academicYearId" required className="w-full px-4 py-2.5 bg-[var(--background)] border border-gray-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/10 outline-none transition-all appearance-none">
                    {years.map(y => <option key={y.id} value={y.id}>{y.yearBS}</option>)}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Batch Year</label>
                  <input name="year" type="number" required defaultValue={1} className="w-full px-4 py-2.5 bg-[var(--background)] border border-gray-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/10 outline-none transition-all" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Section</label>
                  <input name="section" required defaultValue="A" className="w-full px-4 py-2.5 bg-[var(--background)] border border-gray-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-primary/10 outline-none transition-all" />
                </div>
                <div className="flex items-end">
                  <Button type="submit" isLoading={saving} className="w-full uppercase tracking-widest text-[10px]">
                    Save Class
                  </Button>
                </div>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Data View */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === "programs" && (
            <DataTable 
              title="Available Programs"
              columns={programColumns}
              data={programs}
              loading={loading}
            />
          )}

          {activeTab === "years" && (
            <DataTable 
              title="Academic Calendar"
              columns={yearColumns}
              data={years}
              loading={loading}
            />
          )}

          {activeTab === "classes" && (
            <DataTable 
              title="Active Classes & Batches"
              columns={classColumns}
              data={classes}
              loading={loading}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {error && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3">
          <Award className="text-red-600" size={18} />
          <p className="text-[10px] font-black text-red-600 uppercase tracking-widest">{error}</p>
        </div>
      )}
    </div>
  );
}

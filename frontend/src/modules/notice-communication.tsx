"use client";

import React, { useEffect, useState } from "react";
import DataTable from "@/components/DataTable";
import StatCard from "@/components/StatCard";
import { apiClient, Notice as ApiNotice } from "@/lib/api";
import { Button, Card, CardTitle, CardContent } from "@/components/ui";

export default function NoticePage() {
  const [notices, setNotices] = useState<ApiNotice[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [posting, setPosting] = useState(false);

  const load = async () => {
    setError(null);
    try {
      const data = await apiClient.getNotices({ limit: "50" });
      setNotices(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load notices");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const postNotice = async () => {
    if (!title.trim() || !content.trim()) return;
    setPosting(true);
    setError(null);
    try {
      await apiClient.createNotice({ title, content });
      setTitle("");
      setContent("");
      await load();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to post notice");
    } finally {
      setPosting(false);
    }
  };

  const noticeColumns = [
    { header: "Date", accessor: "createdAt", render: (row: any) => (row.createdAt ? new Date(row.createdAt).toLocaleDateString() : "-") },
    { header: "Title", accessor: "title" },
    { 
      header: "Audience", 
      accessor: "id",
      render: () => (
        <span className="px-2 py-0.5 bg-blue-50/50 text-blue-700 rounded-md text-[9px] font-black uppercase tracking-widest">
          All
        </span>
      )
    },
    {
      header: "Action",
      accessor: "id",
      render: () => (
        <button className="text-secondary font-black uppercase tracking-widest text-[9px] hover:underline">Edit</button>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-primary tracking-tight uppercase leading-none">Communication Center</h2>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[9px] mt-1">Broadcast notices and manage messages</p>
        </div>
        <Button className="uppercase tracking-widest text-[10px]" variant="secondary">
          <Send size={14} className="mr-2" />
          Broadcast
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard label="Unread Messages" value="0" icon={Mail} />
        <StatCard label="Active Notices" value={String(notices.length)} icon={Megaphone} />
        <StatCard label="Parent Queries" value="0" icon={MessageSquare} trend="Stable" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
           <DataTable 
             title="Published Notices"
             columns={noticeColumns}
             data={notices}
           />
        </div>
        <Card className="lg:col-span-1">
           <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-widest mb-4">Post Notice</h3>
           <div className="space-y-3">
              <div className="space-y-1">
                 <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Title</label>
                 <input value={title} onChange={(e) => setTitle(e.target.value)} type="text" className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg focus:ring-1 focus:ring-primary/20 font-bold text-[12px]" placeholder="Enter title..." />
              </div>
              <div className="space-y-1">
                 <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">Content</label>
                 <textarea value={content} onChange={(e) => setContent(e.target.value)} className="w-full px-3 py-2 bg-[var(--background)] border-none rounded-lg focus:ring-1 focus:ring-primary/20 font-bold h-24 text-[12px]" placeholder="Write notice here..."></textarea>
              </div>
              <Button isLoading={posting} onClick={postNotice} type="button" className="w-full text-[9px] uppercase tracking-widest">Post Notice</Button>
           </div>
        </Card>
      </div>

      {error && <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">{error}</p>}
    </div>
  );
}

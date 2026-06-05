"use client";

import React, { useState, useEffect } from "react";
import { getAdmins, createAdmin, deleteAdmin } from "@/actions/admin-auth";
import { Trash2, UserPlus, Shield, Loader2 } from "lucide-react";
import { useSession } from "next-auth/react";

export default function AdminsPage() {
  const { data: session } = useSession();
  const [admins, setAdmins] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchAdmins = async () => {
    setIsLoading(true);
    const res = await getAdmins();
    if (res.success) {
      setAdmins(res.admins);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage("");
    setError("");

    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);

    const res = await createAdmin(formData);
    
    if (res.error) {
      setError(res.error);
    } else {
      setMessage("New admin successfully added.");
      setEmail("");
      setPassword("");
      fetchAdmins(); // Refresh the list
    }
    setIsSubmitting(false);
  };

  const handleDelete = async (id: string, adminEmail: string) => {
    if (adminEmail === session?.user?.email) {
      alert("You cannot delete yourself.");
      return;
    }
    if (confirm(`Are you sure you want to revoke access for ${adminEmail}?`)) {
      const res = await deleteAdmin(id);
      if (res.error) {
        alert(res.error);
      } else {
        fetchAdmins();
      }
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white tracking-wide">Admin Management</h1>
        <p className="text-zinc-400 mt-1">Add or remove administrators who can access this dashboard.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Add Admin Form */}
        <div className="md:col-span-1">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6">
            <div className="flex items-center gap-2 text-white font-bold pb-4 border-b border-zinc-800">
              <UserPlus className="h-5 w-5 text-[#ccff00]" />
              <h3 className="tracking-wide">Add New Admin</h3>
            </div>
            
            <form onSubmit={handleAddAdmin} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="newadmin@example.com"
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ccff00] transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Secure Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#ccff00] transition-colors"
                />
              </div>

              {error && <p className="text-red-500 text-xs font-medium bg-red-500/10 p-3 rounded-lg border border-red-500/20">{error}</p>}
              {message && <p className="text-[#ccff00] text-xs font-medium bg-[#ccff00]/10 p-3 rounded-lg border border-[#ccff00]/20">{message}</p>}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-white text-black hover:bg-zinc-200 font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : "Create Admin Account"}
              </button>
            </form>
          </div>
        </div>

        {/* Existing Admins List */}
        <div className="md:col-span-2">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-zinc-800 flex items-center gap-2 text-white font-bold">
              <Shield className="h-5 w-5 text-[#ccff00]" />
              <h3 className="tracking-wide">Authorized Administrators</h3>
            </div>
            
            {isLoading ? (
              <div className="p-8 flex justify-center text-zinc-500">
                <Loader2 className="h-8 w-8 animate-spin" />
              </div>
            ) : (
              <div className="divide-y divide-zinc-800">
                {admins.map((admin) => (
                  <div key={admin._id} className="p-6 flex items-center justify-between hover:bg-zinc-800/50 transition-colors">
                    <div className="space-y-1">
                      <p className="font-bold text-white flex items-center gap-2">
                        {admin.email}
                        {admin.email === session?.user?.email && (
                          <span className="text-[10px] uppercase tracking-wider font-bold bg-[#ccff00] text-black px-2 py-0.5 rounded-full">
                            You
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-zinc-500">
                        Added on {new Date(admin.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    
                    {admin.email !== session?.user?.email && (
                      <button
                        onClick={() => handleDelete(admin._id, admin.email)}
                        className="p-2 text-zinc-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
                        title="Revoke Access"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Lock, Building2, AlertCircle } from 'lucide-react';
import { COLLEGES } from '../data/colleges';
import { ADMIN_PASSWORD } from '../config/adminConfig';

export default function AdminAuthGate({ onSuccess, onCancel }) {
  const [selectedCollege, setSelectedCollege] = useState(COLLEGES[0]);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setError("");
      onSuccess(selectedCollege);
    } else {
      setError("비밀번호가 맞지 않습니다");
    }
  };

  return (
    <div className="max-w-md mx-auto my-8 sm:my-16 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-[#006838] flex items-center justify-center border border-emerald-200">
          <Lock className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900">관리자 확인</h2>
          <p className="text-xs text-slate-500">담당 단과대와 비밀번호를 입력해 주세요.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="admin-auth-college" className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center gap-1">
            <Building2 className="w-3.5 h-3.5 text-[#006838]" />
            담당 단과대
          </label>
          <select
            id="admin-auth-college"
            value={selectedCollege}
            onChange={(e) => setSelectedCollege(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-[#006838] focus:outline-none"
          >
            {COLLEGES.map((college) => (
              <option key={college} value={college}>{college}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="admin-auth-password" className="block text-xs font-bold text-slate-700 mb-1.5">
            비밀번호
          </label>
          <input
            id="admin-auth-password"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError("");
            }}
            placeholder="비밀번호 입력"
            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-[#006838] focus:outline-none"
            autoFocus
          />
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-3.5 py-2.5 rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="pt-2 flex flex-col gap-2">
          <button
            type="submit"
            className="w-full py-3 bg-[#006838] hover:bg-[#00874a] text-white rounded-2xl text-sm font-bold transition"
          >
            확인
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl text-xs font-semibold transition"
          >
            학생 화면으로 돌아가기
          </button>
        </div>
      </form>
    </div>
  );
}

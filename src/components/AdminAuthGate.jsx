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
    <div className="max-w-md mx-auto my-8 sm:my-16 bg-white rounded-xl p-6 sm:p-8 border border-slate-200">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-11 h-11 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center border border-slate-200">
          <Lock className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-card-title lg:text-section-title font-bold text-slate-900">관리자 확인</h2>
          <p className="text-body-sm lg:text-body-lg text-slate-500">담당 단과대와 비밀번호를 입력해 주세요.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="admin-auth-college" className="block text-body-sm lg:text-body-lg font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-slate-500" />
            담당 단과대
          </label>
          <select
            id="admin-auth-college"
            value={selectedCollege}
            onChange={(e) => setSelectedCollege(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-body-sm lg:text-body-lg font-semibold text-slate-800 focus:ring-2 focus:ring-[#006838] focus:outline-none"
          >
            {COLLEGES.map((college) => (
              <option key={college} value={college}>{college}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="admin-auth-password" className="block text-body-sm lg:text-body-lg font-bold text-slate-700 mb-1.5">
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
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 text-body-sm lg:text-body-lg focus:ring-2 focus:ring-[#006838] focus:outline-none"
            autoFocus
          />
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-body-sm lg:text-body-lg font-semibold px-3.5 py-2.5 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="pt-2 flex flex-col gap-2">
          <button
            type="submit"
            className="w-full py-3 bg-[#006838] hover:bg-[#004d2a] text-white rounded-lg text-body-sm lg:text-body-lg font-bold transition"
          >
            확인
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-body-sm lg:text-body-lg font-semibold transition"
          >
            학생 화면으로 돌아가기
          </button>
        </div>
      </form>
    </div>
  );
}

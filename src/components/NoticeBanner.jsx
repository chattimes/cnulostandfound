import React from 'react';
import { Info } from 'lucide-react';

export default function NoticeBanner() {
  return (
    <div className="bg-slate-100 border border-slate-200 rounded-xl px-4 py-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-body-sm lg:text-body-lg text-slate-700">
      <div className="flex items-center space-x-1.5 font-bold text-slate-900 shrink-0">
        <Info className="w-5 h-5 text-slate-600 shrink-0" />
        <span>보관 기간 안내</span>
      </div>
      <span className="text-slate-700">
        습득물은 접수일로부터 14일간 보관 단과대학에서 보관합니다. 기간이 지나면 폐기될 수 있으니 기한 안에 찾아가 주세요.
      </span>
    </div>
  );
}

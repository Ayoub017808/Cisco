import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-collaboration',
  imports: [MatIconModule],
  template: `
    <div class="max-w-4xl mx-auto py-6 animate-in fade-in duration-500">
      <header class="mb-10 pb-6 border-b border-slate-200">
        <div class="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full mb-3">
          <mat-icon class="!w-4 !h-4 !text-base">groups</mat-icon> منصة التعاون
        </div>
        <h1 class="text-2xl font-bold text-slate-800 mb-2">مشاركة تصاميم الشبكات وتبادل الملاحظات</h1>
        <p class="text-slate-500 text-sm">بيئة تفاعلية لدعم التعلم الجماعي وتبادل الخبرات بين مصممي الشبكات.</p>
      </header>

      <div class="space-y-8">
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 class="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span class="text-emerald-600">●</span> آلية التعاون المقترحة
          </h3>
          <p class="text-slate-600 text-sm leading-relaxed mb-6">
            نقترح إنشاء <strong>"معرض مشاريع الشبكات (Network Showcase)"</strong> المدمج مع نظام تقييم الأقران. تتيح هذه الآلية للطلاب رفع ملفات مشاريعهم (.pkt) من برنامج Packet Tracer مع وصف دقيق لهيكلية تصميمهم.
          </p>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div class="text-xl mb-2">📤</div>
              <h4 class="font-bold text-sm text-slate-800 mb-1">رفع ومشاركة الملفات</h4>
              <p class="text-xs text-slate-500">يشارك الطالب ملف المحاكاة الخاص به عبر المنصة للاطلاع والتجربة المباشرة.</p>
            </div>
            <div class="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div class="text-xl mb-2">💬</div>
              <h4 class="font-bold text-sm text-slate-800 mb-1">التعليقات البناءة</h4>
              <p class="text-xs text-slate-500">يقوم الطلاب الآخرون بتحميل الملف واختباره وتدوين ملاحظات حول قوة الأداء والاعتمادية.</p>
            </div>
            <div class="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div class="text-xl mb-2">🏆</div>
              <h4 class="font-bold text-sm text-slate-800 mb-1">حل المشكلات الجماعي</h4>
              <p class="text-xs text-slate-500">طرح مشكلة محددة ومكافأة الفريق الذي يقدم التصميم الأكثر كفاءة وأمانًا.</p>
            </div>
          </div>
        </div>

        <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 class="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span class="text-emerald-600">●</span> التأثير على التعلم الذاتي ومشاريع البنية التحتية
          </h3>
          <ul class="space-y-3">
            <li class="flex items-start gap-3">
              <mat-icon class="text-emerald-500 !w-5 !h-5 !text-lg shrink-0 mt-0.5">check_circle</mat-icon>
              <p class="text-sm text-slate-600 leading-relaxed">
                <strong>تعزيز التفكير النقدي:</strong> عندما يقوم الطالب بمراجعة وتجربة مشروع زميله، فإنه يبحث عن الثغرات وكيفية التحسين التدريجي، مما ينمي مهارات اكتشاف الأخطاء (Troubleshooting).
              </p>
            </li>
            <li class="flex items-start gap-3">
              <mat-icon class="text-emerald-500 !w-5 !h-5 !text-lg shrink-0 mt-0.5">check_circle</mat-icon>
              <p class="text-sm text-slate-600 leading-relaxed">
                <strong>محاكاة فرق العمل الحقيقية:</strong> مشاريع البنية التحتية الرقمية الكبرى (مثل ربط مدن نيوم الذكية) تبنيها المجموعات، وهذا التعاون يصقل المهارات الجماعية.
              </p>
            </li>
            <li class="flex items-start gap-3">
              <mat-icon class="text-emerald-500 !w-5 !h-5 !text-lg shrink-0 mt-0.5">check_circle</mat-icon>
              <p class="text-sm text-slate-600 leading-relaxed">
                <strong>تبادل المعرفة المفتوح:</strong> الطالب الذي يواجه صعوبة يمكنه دراسة تصاميم زملائه كنموذج تطبيقي لتعلم الممارسات الحديثة.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  `
})
export class CollaborationComponent {}

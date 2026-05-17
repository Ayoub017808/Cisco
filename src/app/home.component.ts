import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-home',
  imports: [RouterLink, MatIconModule],
  template: `
    <div class="flex flex-col py-6 md:py-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div class="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row items-center gap-8 justify-between">
        <div class="max-w-2xl text-right">
          <div class="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full mb-4">
            <span class="w-2 h-2 rounded-full bg-emerald-500"></span> المستوى: أساسيات إلى متقدم
          </div>
          <h1 class="text-3xl md:text-4xl font-bold text-slate-800 mb-6 leading-tight underline decoration-emerald-500 decoration-4 underline-offset-8">
            درس تفاعلي متكامل لمحاكاة الشبكات
          </h1>
          <p class="text-lg text-slate-600 leading-relaxed mb-6">
            اكتشف عالم <strong>Cisco Packet Tracer</strong> بأسلوب مبسط وعملي. 
            صُمم هذا المحتوى ليمزج النظري بالعملي ويدمج استراتيجيات التعلم الحديثة لمواكبة البنية التحتية الرقمية.
          </p>
        </div>
        <div class="w-full md:w-1/3 vision-gradient p-8 rounded-2xl text-white shadow-lg shadow-emerald-200/50 flex flex-col justify-center">
          <div class="flex justify-between items-start mb-4"><h3 class="font-bold text-lg">رؤية المملكة 2030</h3><span class="text-2xl">🇸🇦</span></div>
          <p class="text-sm opacity-90 leading-relaxed mb-6">يهدف هذا الدرس لتمكين الكوادر الوطنية من بناء بنية تحتية رقمية عالمية المستوى تدعم المدن الذكية مثل ذا لاين.</p>
          <div class="text-xs font-bold py-1.5 px-3 bg-white/20 rounded inline-block self-start">التحول الرقمي</div>
        </div>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        <a routerLink="/devices" class="device-card bg-white rounded-2xl p-6 flex flex-col hover:shadow-md">
          <div class="text-3xl mb-4">🌐</div>
          <h2 class="text-lg font-bold mb-2 text-slate-800">أجهزة الشبكات</h2>
          <p class="text-slate-500 text-sm leading-relaxed">استكشف أدوار الأجهزة بطريقة مبسطة، وتعرف على وظائف الموجهات والمبدلات.</p>
        </a>
        
        <a routerLink="/exercises" class="device-card bg-white rounded-2xl p-6 flex flex-col hover:shadow-md">
          <div class="text-3xl mb-4">⚡</div>
          <h2 class="text-lg font-bold mb-2 text-slate-800">تمارين المحاكاة</h2>
          <p class="text-slate-500 text-sm leading-relaxed">سيناريوهات حية متدرجة الصعوبة مستوحاة من بيئة العمل والمشاريع السعودية الكبرى.</p>
        </a>
        
        <a routerLink="/simulator" class="device-card bg-white rounded-2xl p-6 flex flex-col hover:shadow-md">
          <div class="text-3xl mb-4">🖥️</div>
          <h2 class="text-lg font-bold mb-2 text-slate-800">التطبيق والمحاكاة</h2>
          <p class="text-slate-500 text-sm leading-relaxed">جرب مهاراتك من خلال محاكي تفاعلي احترافي يربط الأجهزة ويدعم التعلم الذاتي.</p>
        </a>
      </div>
    </div>
  `
})
export class HomeComponent {}

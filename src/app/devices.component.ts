import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-devices',
  imports: [MatIconModule],
  template: `
    <div class="max-w-6xl mx-auto py-6 animate-in fade-in duration-500">
      <header class="mb-10 pb-6 border-b border-slate-200">
        <div class="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full mb-3">
          <mat-icon class="!w-4 !h-4 !text-base">view_module</mat-icon> مكتبة الأجهزة
        </div>
        <h1 class="text-2xl font-bold text-slate-800 mb-2">أجهزة الشبكات الأساسية</h1>
        <p class="text-slate-500 text-sm">شرح مبسط يربط الجهاز التقني بوظيفة من حياتنا اليومية لتبديل التعقيد بالفهم السلس والمباشر.</p>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (device of devices; track device.name) {
          <div class="device-card bg-white p-6 rounded-2xl flex flex-col bg-slate-50 relative hover:shadow-md">
            <div class="flex justify-between items-start mb-4">
              <div class="w-10 h-10 bg-slate-200 rounded text-slate-700 flex items-center justify-center shrink-0">
                <mat-icon class="!w-6 !h-6 !text-2xl">{{device.icon}}</mat-icon>
              </div>
              <div class="text-xs font-bold font-mono text-emerald-600 bg-emerald-50 px-2 py-1 rounded truncate max-w-[120px]">{{device.enName}}</div>
            </div>
            
            <h2 class="text-lg font-bold text-slate-800 mb-2">{{device.name}}</h2>
            <p class="text-sm text-slate-500 leading-relaxed mb-4 flex-1">{{device.description}}</p>
            
            <div class="bg-indigo-50 text-indigo-800 border-r-2 border-indigo-500 p-3 rounded-l text-xs flex gap-2 items-start mt-auto">
              <span class="text-base leading-none block">💡</span>
              <div>
                 {{device.analogy}}
              </div>
            </div>
          </div>
        }
      </div>

      <!-- أسئلة تقييمية -->
      <div class="mt-10 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 class="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <mat-icon class="!text-xl !w-5 !h-5 text-emerald-600">quiz</mat-icon> تقييم سريع: الأجهزة وتوظيفها
        </h3>
        
        <div class="space-y-4">
           <!-- Question 1 -->
           <div class="bg-slate-50 p-4 rounded-lg border border-slate-100 shadow-sm">
             <strong class="block text-sm text-slate-800 mb-2">1. أي الأجهزة التالية يُعد الأكثر أمانًا وكفاءة لربط مجموعة حواسيب داخل معمل مدرسة، ولماذا؟</strong>
             <div class="text-xs text-slate-500 mb-2"><em>اختر: الهب (Hub) أم السويتش (Switch)</em></div>
             <details class="group cursor-pointer">
                <summary class="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                   إظهار الإجابة <mat-icon class="!w-4 !h-4 !text-base group-open:rotate-180 transition-transform">expand_more</mat-icon>
                </summary>
                <div class="mt-2 pt-2 border-t border-slate-200 text-sm">
                   <span class="font-bold text-slate-800">الإجابة:</span> السويتش (Switch).<br/>
                   <span class="text-slate-600">لأنه يوجه البيانات للجهاز المقصود فقط، بخلاف الـ Hub الذي ينسخ ويبث البيانات للجميع.</span>
                </div>
             </details>
           </div>
           
           <!-- Question 2 -->
           <div class="bg-slate-50 p-4 rounded-lg border border-slate-100 shadow-sm">
             <strong class="block text-sm text-slate-800 mb-2">2. صح أم خطأ: يستطيع السويتش العادي توجيه رسالة من شبكة المنزل إلى خوادم شبكة الإنترنت مباشرة.</strong>
             <details class="group cursor-pointer">
                <summary class="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                   إظهار الإجابة <mat-icon class="!w-4 !h-4 !text-base group-open:rotate-180 transition-transform">expand_more</mat-icon>
                </summary>
                <div class="mt-2 pt-2 border-t border-slate-200 text-sm">
                   <span class="font-bold text-slate-800">الإجابة:</span> خطأ.<br/>
                   <span class="text-slate-600">السويتش يربط الأجهزة في نفس الشبكة فقط. للوصول للإنترنت نحتاج لراوتر.</span>
                </div>
             </details>
           </div>
           
           <!-- Question 3 -->
           <div class="bg-slate-50 p-4 rounded-lg border border-slate-100 shadow-sm">
             <strong class="block text-sm text-slate-800 mb-2">3. مقالي: ما الضرر المحتمل من الاستغناء عن أجهزة "نقطة الوصول" (Access Points) في مستشفى أو شركة كبرى؟</strong>
             <details class="group cursor-pointer">
                <summary class="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                   إظهار الإجابة <mat-icon class="!w-4 !h-4 !text-base group-open:rotate-180 transition-transform">expand_more</mat-icon>
                </summary>
                <div class="mt-2 pt-2 border-t border-slate-200 text-sm">
                   <span class="font-bold text-slate-800">الإجابة:</span> انعدام المرونة الاتصالية.<br/>
                   <span class="text-slate-600">ستفقد القدرة على ربط الأجهزة المتنقلة كالجوّالات والمعدات الطبية اللاسلكية.</span>
                </div>
             </details>
           </div>
        </div>
      </div>
    </div>
  `
})
export class DevicesComponent {
  devices = [
    {
      name: 'الراوتر (الموجّه)',
      enName: 'Router',
      icon: 'share',
      analogy: 'ضابط المرور الذكي أو مرشد خرائط Google.',
      description: 'جهاز وظيفته الأساسية ربط شبكات مختلفة ببعضها (مثل ربط مقر شركة بشبكة الإنترنت). يمتلك "خريطة" تُعرف بجدول التوجيه لاختيار أسرع مسار لإيصال البيانات لمتلقيها باحترافية.'
    },
    {
      name: 'السويتش (المُبدّل)',
      enName: 'Switch',
      icon: 'device_hub',
      analogy: 'موزع البريد الدقيق والموثوق داخل مبنى ضخم.',
      description: 'يُستخدم لربط الأجهزة داخل نفس الشبكة المحلية (LAN). يتميز بذكائه المعماري؛ حيث يحفظ العناوين الفيزيائية (MAC Address) ويرسل الرسالة للمستلم المعني فقط.'
    },
    {
      name: 'الهب (المُجمّع)',
      enName: 'Hub',
      icon: 'adjust',
      analogy: 'مكبر الصوت (الميكروفون) في قاعة مزدحمة.',
      description: 'جهاز قديم البنية، يستقبل الرسالة ويقوم بنسخها وبثها لجميع الأجهزة الأخرى مما يسبب ازدحاماً عشوائياً وتصادمات للبيانات (يُنصح بتجنبه).'
    },
    {
      name: 'المودم',
      enName: 'Modem',
      icon: 'settings_input_antenna',
      analogy: 'المُترجم الفوري الدولي.',
      description: 'يحول الإشارات التماثلية القادمة من مزود الخدمة إلى إشارات رقمية تفهمها أجهزة الحاسب لدينا، ويقوم بالعكس عند الإرسال خارج الشبكة.'
    },
    {
      name: 'نقطة الوصول',
      enName: 'Access Point',
      icon: 'wifi',
      analogy: 'برج البث الداخلي والعمود الفقري للأجهزة الذكية.',
      description: 'يستقبل الاتصال السلكي ويحوله إلى إشارة لاسلكية (Wi-Fi) لتمكين الهواتف والأجهزة المحمولة من الاتصال بالشبكة المركزية بسهولة ومرونة.'
    },
    {
      name: 'الخادم',
      enName: 'Server',
      icon: 'dns',
      analogy: 'أمين المكتبة المركزي ومستودع الثروات.',
      description: 'حاسوب يتميز بمواصفات جبارة يعمل على مدار الساعة. يخزن قواعد البيانات ويستضيف المواقع ويدير صلاحيات المستخدمين بأمان عالٍ.'
    }
  ];
}

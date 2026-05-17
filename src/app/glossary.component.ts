import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-glossary',
  imports: [MatIconModule],
  template: `
    <div class="max-w-5xl mx-auto py-6 animate-in fade-in duration-500">
      <header class="mb-10 pb-6 border-b border-slate-200">
        <div class="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full mb-3">
          <mat-icon class="!w-4 !h-4 !text-base">menu_book</mat-icon> المصطلحات الأساسية
        </div>
        <h1 class="text-2xl font-bold text-slate-800 mb-2">قاموس مصطلحات الشبكات</h1>
        <p class="text-slate-500 text-sm">أهم المفاهيم والأجهزة المشروحة بأسلوب مبسط ومناسب للمبتدئين.</p>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        @for (term of terms; track term.name) {
          <div class="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <h3 class="text-lg font-bold text-slate-800 mb-2 flex items-center justify-between">
              {{term.name}}
              <span class="text-xs font-mono text-emerald-600 bg-emerald-50 px-2 py-1 rounded">{{term.enName}}</span>
            </h3>
            <p class="text-slate-600 text-sm leading-relaxed">{{term.desc}}</p>
          </div>
        }
      </div>
    </div>
  `
})
export class GlossaryComponent {
  terms = [
    { name: 'عنوان الإنترنت', enName: 'IP Address', desc: 'معرف رقمي فريد يُعطى لكل جهاز على الشبكة، يشبه "رقم المنزل" الذي يمكن من خلاله إرسال واستقبال البيانات.' },
    { name: 'قناع الشبكة', enName: 'Subnet Mask', desc: 'رقم يحدد أي جزء من عنوان IP يتبع للشبكة وأيها يتبع للجهاز، ليساعد في تنظيم وفصل الشبكات.' },
    { name: 'البوابة الافتراضية', enName: 'Default Gateway', desc: 'مخرج الشبكة المحلية (غالبًا هو عنوان الراوتر)، تُرسل إليه البيانات عندما تريد الخروج إلى الإنترنت أو شبكة أخرى.' },
    { name: 'الشبكة الوهمية', enName: 'VLAN', desc: 'تقنية لتقسيم سويتش واحد إلى عدة شبكات منفصلة منطقيًا لزيادة الأمان وتقليل الازدحام.' },
    { name: 'موزع العناوين', enName: 'DHCP', desc: 'بروتوكول يقوم بتوزيع عناوين IP تلقائيًا على الأجهزة بمجرد اتصالها بالشبكة لتوفير الوقت وتجنب الأخطاء.' },
    { name: 'دليل الأسماء', enName: 'DNS', desc: 'نظام يترجم أسماء المواقع (مثل google.com) إلى عناوين IP رقمية يفهمها الحاسوب، مثل "دليل الهاتف".' },
    { name: 'مترجم العناوين', enName: 'NAT', desc: 'تقنية تحول عنوان IP الخاص الداخلي إلى عنوان IP عام ليتمكن الجهاز من التصفح على شبكة الإنترنت.' },
    { name: 'الراوتر', enName: 'Router', desc: 'يوجه البيانات بين الشبكات المختلفة ويختار أفضل مسار لها.' },
    { name: 'السويتش', enName: 'Switch', desc: 'يربط الأجهزة داخل نفس الشبكة بدقة، ويرسل البيانات للمستلم المقصود فقط.' },
    { name: 'الهب', enName: 'Hub', desc: 'مجمع قديم ينسخ البيانات ويرسلها لجميع الأجهزة، مما يسبب بطء الشبكة.' },
    { name: 'المودم', enName: 'Modem', desc: 'يحول إشارات مزود خدمة الإنترنت إلى إشارات يفهمها الراوتر والحاسوب.' },
    { name: 'نقطة الوصول', enName: 'Access Point', desc: 'تبث إشارة الـ Wi-Fi لتربط الأجهزة اللاسلكية بالشبكة السلكية.' },
    { name: 'الخادم', enName: 'Server', desc: 'حاسوب ذو إمكانيات عالية يوفر خدمات أو بيانات لباقي الأجهزة في الشبكة.' }
  ];
}

import { Component, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-interactive-quiz',
  imports: [CommonModule, MatIconModule],
  template: `
     <div class="bg-white p-4 rounded-lg shadow-sm border border-slate-100">
        <strong class="block text-sm text-slate-800 mb-2">{{question().question}}</strong>
        <div class="text-xs text-slate-600 mb-4"><em>النوع: {{question().type}}</em></div>
        
        <div class="space-y-2">
            @for (choice of question().choices; track choice) {
               <button 
                  (click)="selectAnswer(choice)"
                  [disabled]="answered()"
                  class="w-full text-right px-3 py-2 rounded-lg border text-sm transition-colors duration-200"
                  [ngClass]="getButtonClass(choice)">
                  {{choice}}
               </button>
            }
        </div>
        
        @if (answered()) {
           <div class="mt-4 pt-3 border-t border-slate-100 animate-in fade-in slide-in-from-top-2">
              <div class="flex items-center gap-2 mb-1" [class.text-emerald-600]="isCorrect()" [class.text-red-500]="!isCorrect()">
                 <mat-icon class="!w-5 !h-5 !text-xl">{{isCorrect() ? 'check_circle' : 'cancel'}}</mat-icon>
                 <span class="font-bold text-sm">{{isCorrect() ? 'إجابة صحيحة!' : 'إجابة خاطئة، الإجابة الصحيحة هي: ' + question().correctAnswer}}</span>
              </div>
              <p class="text-xs text-slate-600 mt-1 pr-7">{{question().explanation}}</p>
           </div>
        }
     </div>
  `
})
export class InteractiveQuizComponent {
  question = input.required<any>();
  selected = signal<string | null>(null);
  answered = signal<boolean>(false);
  isCorrect = signal<boolean>(false);

  selectAnswer(choice: string) {
     if (this.answered()) return;
     this.selected.set(choice);
     this.answered.set(true);
     this.isCorrect.set(choice === this.question().correctAnswer);
  }

  getButtonClass(choice: string) {
     if (!this.answered()) return 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800';
     if (choice === this.question().correctAnswer) return 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold';
     if (choice === this.selected() && !this.isCorrect()) return 'bg-red-50 border-red-500 text-red-800';
     return 'bg-slate-50 border-slate-200 text-slate-400 opacity-50';
  }
}

@Component({
  selector: 'app-exercises',
  imports: [MatIconModule, InteractiveQuizComponent],
  template: `
    <div class="max-w-5xl mx-auto py-6 animate-in fade-in duration-500">
      <header class="mb-10 pb-6 border-b border-slate-200">
        <div class="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full mb-3">
          <mat-icon class="!w-4 !h-4 !text-base">bolt</mat-icon> تمارين وتحديات متقدمة
        </div>
        <h1 class="text-2xl font-bold text-slate-800 mb-2">سيناريوهات المحاكاة التفاعلية</h1>
        <p class="text-slate-500 text-sm">تمارين عملية متدرجة مبنية على بيئة العمل في المملكة لتدريبك على التحديات الواقعية مع تقييم فوري.</p>
      </header>

      <div class="space-y-8">
        @for (ex of exercises; track ex.id) {
          <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <div class="flex flex-col md:flex-row justify-between items-start mb-6 gap-4 border-b border-slate-100 pb-4">
              <div>
                <div class="flex items-center gap-2 mb-2">
                  <span class="text-[10px] uppercase font-mono px-2 py-0.5 rounded font-bold tracking-wider" [class]="ex.levelClass">{{ex.level}}</span>
                </div>
                <h3 class="text-lg font-bold flex items-center gap-2 text-slate-800">
                  <mat-icon class="text-emerald-500">api</mat-icon> {{ex.title}}
                </h3>
              </div>
              <div class="flex items-center gap-2 text-xs font-bold text-slate-600 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-200">
                <mat-icon class="!w-4 !h-4 !text-base text-rose-500">location_on</mat-icon> {{ex.location}}
              </div>
            </div>
            
            <p class="text-slate-600 mb-6 text-sm leading-relaxed">{{ex.description}}</p>
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <!-- الاستراتيجية التعليمية المدمجة -->
              <div class="lg:col-span-2 bg-indigo-50/50 p-4 rounded-xl border border-indigo-100 flex items-start gap-4">
                 <div class="bg-indigo-100 text-indigo-700 p-2 rounded-lg shrink-0 mt-1">
                    <mat-icon class="!w-5 !h-5 !text-xl">psychology</mat-icon>
                 </div>
                 <div>
                    <h4 class="text-sm font-bold text-indigo-900 mb-1">الاستراتيجية المطبقة: {{ex.strategy.name}}</h4>
                    <p class="text-xs text-indigo-800 leading-relaxed">{{ex.strategy.desc}}</p>
                 </div>
              </div>

              <!-- الأجهزة والأدوات -->
              <div class="bg-slate-50 p-4 rounded-xl">
                <h4 class="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider flex items-center gap-2">
                   الأجهزة المطلوبة
                </h4>
                <div class="flex flex-wrap gap-2">
                  @for (device of ex.devices; track device) {
                    <span class="text-xs bg-white text-slate-700 px-3 py-1.5 rounded-md border border-slate-200 shadow-sm">{{device}}</span>
                  }
                </div>
              </div>

              <!-- خطوات التنفيذ -->
              <div class="bg-slate-50 p-4 rounded-xl">
                <h4 class="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wider flex items-center gap-2">
                   خطوات التنفيذ
                </h4>
                <div class="space-y-3">
                  @for (step of ex.steps; track $index) {
                    <div class="flex items-start gap-3">
                      <div class="w-5 h-5 shrink-0 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold flex items-center justify-center mt-0.5 border border-emerald-200">
                        {{$index + 1}}
                      </div>
                      <span class="text-sm font-medium text-slate-700 leading-relaxed">{{step}}</span>
                    </div>
                  }
                </div>
              </div>
            </div>
            
            <!-- Quiz Section -->
            <div class="bg-slate-50 rounded-xl p-5 border border-slate-200">
               <h4 class="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <mat-icon class="!w-5 !h-5 !text-xl text-indigo-500">quiz</mat-icon> تقييم تفاعلي (اختبر معلوماتك)
               </h4>
               <div class="space-y-4">
                  @for (q of ex.quiz; track q.question) {
                     <app-interactive-quiz [question]="q"></app-interactive-quiz>
                  }
               </div>
            </div>

          </div>
        }
      </div>
    </div>
  `
})
export class ExercisesComponent {
  exercises = [
    {
      id: 1,
      level: 'L1: مبتدئ',
      levelClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      title: 'ربط مقهى ذكي للزوار',
      location: 'مدينة نيوم (NEOM)',
      description: 'بناء شبكة لاسلكية (WLAN) ذكية لخدمة الزوار في أحد مقاهي نيوم. الهدف الأساسي هو تزويد الأجهزة المحمولة بالإنترنت بسلاسة وبشكل آلي.',
      devices: ['1x Access Point', '1x Modem', '3x أجهزة ذكية'],
      steps: [
        'تنزيل جهاز Modem وجهاز Access Point لمنطقة العمل.',
        'توصيل جهاز Access Point بالمودم بشكل مباشر.',
        'إضافة الأجهزة المحمولة وتعيين DHCP لكل جهاز.',
        'التحقق من الحصول على عنوان IP صحيح.'
      ],
      strategy: {
        name: 'التعلم الذاتي والاستكشاف',
        desc: 'يُشجع الطالب على استكشاف إعدادات (DHCP) وتفعيل الشبكة اللاسلكية ذاتياً لمعرفة تكوين الاتصال.'
      },
      quiz: [
        { type: 'اختيار من متعدد', question: 'أي بروتوكول يوفر العناوين الآلية للأجهزة الذكية في مقهى نيوم؟', choices: ['HTTP', 'DHCP', 'FTP', 'DNS'], correctAnswer: 'DHCP', explanation: 'يقوم بروتوكول التكوين الديناميكي (DHCP) بمنح IP تلقائياً للهواتف المحمولة وتلافي التعارض في العناوين.' },
        { type: 'صح وخطأ', question: 'لربط الهواتف اللاسلكية بالشبكة، يجب استخدام Switch كجهاز أساسي للبث.', choices: ['صح', 'خطأ'], correctAnswer: 'خطأ', explanation: 'نحتاج إلى نقطة وصول لاسلكية (Access Point) لربط الأجهزة الذكية بالشبكة، بينما السويتش يستخدم للاتصالات السلكية في الغالب.' }
      ]
    },
    {
      id: 2,
      level: 'L3: متقدم',
      levelClass: 'bg-orange-100 text-orange-800 border-orange-200',
      title: 'تأمين شبكة التحكم الصناعي (SCADA)',
      location: 'أرامكو السعودية، الظهران',
      description: 'تصميم هيكلية آمنة تفصل بين شبكة الموظفين الإدارية وشبكة التحكم الصناعية باستخدام تقنيات التقسيم الوهمي (VLAN) وتوجيه البيانات (Router on a Stick).',
      devices: ['1x Router', '2x Switches', '4x PCs', '2x SCADA Servers'],
      steps: [
        'إنشاء شبكات VLAN للإدارة (VLAN 10) والتحكم (VLAN 20).',
        'ربط منافذ السويتشات المخصصة للموظفين وإعداد Trunk Link بين الأجهزة.',
        'إعداد الراوتر كبوابة لمرور البيانات بين الشبكتين مع تطبيق سياسات لمنع وصول الإدارة لمستشعرات التحكم.',
        'استخدام أمر Ping لاختبار العزل بين الشبكتين.'
      ],
      strategy: {
        name: 'العصف الذهني وحل المشكلات',
        desc: 'يواجه الطالب تحدياً أمنياً خطيراً ويتطلب التفكير النقدي لعزل البيانات الصناعية الحساسة عن الشبكة العامة ومنع الاختراق.'
      },
      quiz: [
        { type: 'صح وخطأ', question: 'منفذ Trunk في السويتش يسمح بمرور حركة بيانات أكثر من VLAN في نفس الوقت.', choices: ['صح', 'خطأ'], correctAnswer: 'صح', explanation: 'رابط הـ Trunk يعمل كجسر لجمع ونقل حزم البيانات من شبكات VLAN مختلفة مع إضافة وسوم تعريفية (Tags).' },
        { type: 'اختيار من متعدد', question: 'ما هو الهدف الأساسي من فصل الشبكات في محطات أرامكو؟', choices: ['زيادة سرعة الأنترنت للموظفين', 'تقليل عدد الكابلات المستخدمة', 'حماية دوائر التحكم الصناعية من الهجمات والفيروسات', 'تسهيل صيانة أجهزة الكمبيوتر'], correctAnswer: 'حماية دوائر التحكم الصناعية من الهجمات والفيروسات', explanation: 'عزل شبكات الـ SCADA يقلل مساحة الهجوم ويمنع انتقال البرمجيات الخبيثة من الشبكة الإدارية إلى غرف التحكم.' }
      ]
    },
    {
      id: 3,
      level: 'L4: خبير',
      levelClass: 'bg-purple-100 text-purple-800 border-purple-200',
      title: 'توجيه البيانات لشبكة الجيل الخامس 5G',
      location: 'مركز عمليات STC، الرياض',
      description: 'تنفيذ بروتوكول التوجيه المفتوح (OSPF) لضمان توجيه ديناميكي سريع ومستقر للحزم بين مراكز البيانات المركزية ومحطات أبراج الـ 5G الطرفية.',
      devices: ['3x Core Routers', '3x Edge Switches', '5G Edge Nodes'],
      steps: [
        'تعريف الشبكات المتصلة ومسارات التوجيه في كل Core Router.',
        'تفعيل OSPF وتحديد الـ Area 0 لجميع الروترات المركزية.',
        'محاكاة انقطاع أحد الروابط السلكية (Link Failure) لمراقبة تحديث مسار البيانات.',
        'التحقق من جدول التوجيه لكل راوتر بعد الانقطاع للتأكد من استمرار عمل الشبكة.'
      ],
      strategy: {
        name: 'التجريب والمحاكاة التدميرية',
        desc: 'كسر أحد المسارات في الشبكة بشكل متعمد ليرى الطالب قدرة الشبكات الحديثة وأنظمة التوجيه الديناميكي على التعافي من الأعطال بمرونة تامة.'
      },
      quiz: [
        { type: 'اختيار من متعدد', question: 'لماذا يُفضل استخدام OSPF في شبكات الاتصالات الكبيرة بدلاً من التوجيه الثابت (Static Routing)؟', choices: ['لأنه أرخص في التنفيذ', 'لأنه يكتشف مسارات بديلة تلقائياً عند انقطاع الكابلات', 'لأنه يمنع الاختراقات بشكل كامل', 'لأنه لا يحتاج إلى عناوين IP'], correctAnswer: 'لأنه يكتشف مسارات بديلة تلقائياً عند انقطاع الكابلات', explanation: 'يستطيع OSPF إعادة بناء جدول التوجيه وإيجاد أقصر مسار جديد للبيانات دون تدخل بشري عند حدوث عطل في الروابط.' },
        { type: 'اختيار من متعدد', question: 'أثناء الانقطاع، تم التوجيه عبر المسار الذي يمتلك تكلفة (Cost) أقل بحسب بروتوكول OSPF. على ماذا تعتمد هذه التكلفة؟', choices: ['عدد الأجهزة الموصولة', 'المساحة الجغرافية للرابط', 'سرعة ونطاق التردد (Bandwidth) للرابط', 'نوع نظام تشغيل الراوتر'], correctAnswer: 'سرعة ونطاق التردد (Bandwidth) للرابط', explanation: 'يحسب OSPF تكلفة المسارات بناءً على الـ Bandwidth، فالمسار ذو السرعة الأعلى ستكون تكلفته أقل وسيكون الخيار الأساسي.' }
      ]
    },
    {
      id: 4,
      level: 'T1: استكشاف الأخطاء',
      levelClass: 'bg-red-100 text-red-800 border-red-200',
      title: 'انقطاع الاتصال بين الإدارة والخوادم',
      location: 'مبنى الإدارة العامة',
      description: 'أبلغ الموظفون عن عدم قدرتهم على الوصول إلى خادم الملفات المركزي. قم بتشخيص المشكلة في الشبكة وتحديد سبب فقدان الحزم (Packet Loss).',
      devices: ['1x Router', '1x Switch', '2x PCs', '1x Server'],
      steps: [
        'استخدم أداة المحاكاة واستخدم خيار (إرسال) من جهاز PC إلى الخادم.',
        'راقب مسار الحزم لمعرفة أين تقف البيانات وتفشل.',
        'تحقق من إعدادات البوابة الافتراضية (Gateway) وIP Address في الأجهزة.',
        'قم بإصلاح الإعداد الناقص وأعد اختبار الاتصال للتأكد من وصول الحزمة.'
      ],
      strategy: {
        name: 'تحليل المشكلات الجذرية',
        desc: 'يحاكي هذا التحدي بيئة الدعم الفني، حيث يحلل الطالب مسار البيانات لاكتشاف الإعدادات المفقودة التي تمنع التوجيه الصحيح.'
      },
      quiz: [
        { type: 'اختيار من متعدد', question: 'إذا كان جهاز PC يستطيع الوصول إلى أجهزة أخرى في نفس الـ Switch ولكنه لا يستطيع الوصول للشبكات الأخرى، ما هو السبب الأرجح؟', choices: ['الكابل معطوب', 'إعدادات البوابة الافتراضية (Gateway) مفقودة أو خاطئة', 'الخادم مغلق', 'تم استخدام كابل تقاطعي بالخطأ'], correctAnswer: 'إعدادات البوابة الافتراضية (Gateway) مفقودة أو خاطئة', explanation: 'جهاز التوجيه (Router) أو الأجهزة تحتاج معرفة بوابتها لتوجيه البيانات خارج الشبكة المحلية.' },
        { type: 'صح وخطأ', question: 'ظهور ايقونة تعجب حمراء فوق الأجهزة في جهاز المحاكاة تعني أن الجهاز سليم ويعمل.', choices: ['صح', 'خطأ'], correctAnswer: 'خطأ', explanation: 'الأيقونة تدل على وجود إعدادات ناقصة كعنوان الـ IP أو البوابة يجب تصحيحها للعمل بشكل سليم.' }
      ]
    },
    {
      id: 5,
      level: 'T2: استكشاف الأخطاء',
      levelClass: 'bg-red-100 text-red-800 border-red-200',
      title: 'توقف مفاجئ في مسارات الشبكة',
      location: 'روابط مركز البيانات',
      description: 'تعاني الشبكة من انقطاع أثناء نقل البيانات من الموجه المركزي إلى المبدل، ويظهر المحاكي رسائل تشير إلى خطأ في إرسال الحزم لبعض المسارات بينما تعمل أخرى.',
      devices: ['2x Switches', '1x Router', 'Cables'],
      steps: [
        'تأكد من عدم وجود كابلات معطلة أو مسارات متوقفة في لوحة المحاكاة.',
        'استخدم أداة (تشغيل/إيقاف) لفحص ما إذا كان هناك منفذ مغلق يدوياً بالخطأ.',
        'تأكد من اختيار نوع الكابل الصحيح عند الاستبدال (عادي أم تقاطعي).',
        'أعد الربط وشغل المسار مجدداً واختبر تدفق البيانات.'
      ],
      strategy: {
        name: 'مراقبة الأداء',
        desc: 'تدريب عملي على مراقبة أداء الشبكة واختيار وسائط النقل المناسبة لمعالجة الانقطاعات المفاجئة.'
      },
      quiz: [
        { type: 'اختيار من متعدد', question: 'عند حدوث انقطاع في رابط بين موجه (Router) ومبدل (Switch)، ما هي أول خطوة يفترض بك عملها؟', choices: ['تغيير كل كلمات المرور', 'استبدال أجهزة الكمبيوتر', 'التحقق من حالة الكابل والمنافذ الموصولة لتحديد وجود عطل (Link Failure)', 'استخدام كابلات أطول'], correctAnswer: 'التحقق من حالة الكابل والمنافذ الموصولة لتحديد وجود عطل (Link Failure)', explanation: 'يجب التحقق من حالة الطبقة المادية (Physical Layer) أولاً مثل الكابلات والمنافذ قبل تغيير أية إعدادات برمجية.' },
        { type: 'صح وخطأ', question: 'استخدام كابل عادي (Straight-through) لربط جهازي Switch معاً هو الخيار الصحيح دائماً.', choices: ['صح', 'خطأ'], correctAnswer: 'خطأ', explanation: 'لربط الأجهزة المتشابهة في الشبكة (مثل Switch مع Switch) يجب استخدام كابل تقاطعي (Crossover).' }
      ]
    }
  ];
}

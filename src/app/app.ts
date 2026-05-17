import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterOutlet, RouterLink, RouterLinkActive} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule],
  template: `
    <div class="min-h-screen flex flex-col font-sans">
      <header class="bg-white/95 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div class="container mx-auto px-6 h-20 flex justify-between items-center">
          <a routerLink="/" class="flex items-center gap-3 group">
            <div class="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-md group-hover:shadow-lg transition-all duration-300 transform group-hover:-translate-y-0.5">
               <mat-icon class="!w-6 !h-6 !text-2xl">route</mat-icon>
            </div>
            <div class="flex flex-col justify-center">
               <h1 class="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-l from-emerald-800 to-teal-600 tracking-tight leading-none mb-1">أكاديمية الشبكات</h1>
               <p class="text-[11px] text-slate-500 uppercase tracking-widest font-bold flex items-center gap-1.5 opacity-80"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Cisco Packet Tracer</p>
            </div>
          </a>
          <nav class="flex gap-1 overflow-x-auto w-full md:w-auto h-full items-center">
            <a routerLink="/" routerLinkActive="text-emerald-700 bg-emerald-50 rounded-lg shrink-0" [routerLinkActiveOptions]="{exact: true}" class="px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition flex items-center gap-1.5 text-sm whitespace-nowrap">
               <mat-icon class="!text-[1.2rem] !w-5 !h-5">home</mat-icon> الرئيسية
            </a>
            <a routerLink="/devices" routerLinkActive="text-emerald-700 bg-emerald-50 rounded-lg shrink-0" class="px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition flex items-center gap-1.5 text-sm whitespace-nowrap">
               <mat-icon class="!text-[1.2rem] !w-5 !h-5">router</mat-icon> الأجهزة
            </a>
            <a routerLink="/exercises" routerLinkActive="text-emerald-700 bg-emerald-50 rounded-lg shrink-0" class="px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition flex items-center gap-1.5 text-sm whitespace-nowrap">
               <mat-icon class="!text-[1.2rem] !w-5 !h-5">edit_document</mat-icon> محاكاة
            </a>
            <a routerLink="/simulator" routerLinkActive="text-emerald-700 bg-emerald-50 rounded-lg shrink-0" class="px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition flex items-center gap-1.5 text-sm whitespace-nowrap">
               <mat-icon class="!text-[1.2rem] !w-5 !h-5">precision_manufacturing</mat-icon> محاكي تطبيقي
            </a>
            <a routerLink="/glossary" routerLinkActive="text-emerald-700 bg-emerald-50 rounded-lg shrink-0" class="px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition flex items-center gap-1.5 text-sm whitespace-nowrap">
               <mat-icon class="!text-[1.2rem] !w-5 !h-5">menu_book</mat-icon> المصطلحات
            </a>
            <a routerLink="/collaboration" routerLinkActive="text-emerald-700 bg-emerald-50 rounded-lg shrink-0" class="px-3 py-2 text-slate-600 hover:bg-slate-50 rounded-lg font-medium transition flex items-center gap-1.5 text-sm whitespace-nowrap">
               <mat-icon class="!text-[1.2rem] !w-5 !h-5">groups</mat-icon> التعاون
            </a>
          </nav>
        </div>
      </header>
      <main class="flex-grow container mx-auto px-6 py-8 relative overflow-hidden bg-slate-50">
        <router-outlet></router-outlet>
      </main>
      <footer class="h-12 bg-white border-t border-slate-200 flex items-center justify-between px-8 text-xs text-slate-400">
        <div>© 2025 أكاديمية الشبكات - مدرسة ثانوية الركوبة - التدريب التفاعلي</div>
        <div>جميع الحقوق محفوظة</div>
      </footer>
    </div>
  `
})
export class App {}

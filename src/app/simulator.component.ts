import { Component, signal, computed, ElementRef, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

type NodeCategory = 'router' | 'switch' | 'pc' | 'server' | 'hub';

interface SimNode {
  id: number;
  type: NodeCategory;
  x: number;
  y: number;
  name: string;
  ipAddress?: string;
  gateway?: string;
  status?: 'active' | 'inactive';
}

interface Edge {
  id: number;
  from: number;
  to: number;
  status: 'active' | 'inactive';
  cableType?: 'straight' | 'crossover';
}

interface Packet {
  id: number;
  x: number;
  y: number;
  path: number[];
  currentNodeIndex: number;
  status: 'routing' | 'arrived' | 'failed';
  willFail: boolean;
}

export interface PingResult {
    source: string;
    target: string;
    targetIp: string;
    success: boolean;
    latency: number;
    messages: string[];
}

@Component({
  selector: 'app-simulator',
  imports: [MatIconModule, CommonModule],
  template: `
    <div class="max-w-6xl mx-auto py-6 animate-in fade-in duration-500">
      <header class="mb-6 pb-4 border-b border-slate-200">
        <div class="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full mb-3">
          <mat-icon class="!w-4 !h-4 !text-base">precision_manufacturing</mat-icon> التطبيق العملي
        </div>
        <h1 class="text-2xl font-bold text-slate-800 mb-2">محاكي الشبکات التفاعلي</h1>
        <p class="text-slate-500 text-sm">بيئة افتراضية لمحاكاة بناء وتوصيل أجهزة الشبكات بشكل احترافي، تدعم استراتيجية التعلم الذاتي وحل المشكلات بالتجربة والخطأ.</p>
      </header>

      <div class="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row overflow-hidden" style="min-h: 600px;">
        <!-- Toolbar -->
        <div class="w-full md:w-64 bg-slate-50 border-b md:border-b-0 md:border-l border-slate-200 p-4 flex flex-col gap-6">
          
          <div>
            <h3 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">الأوضاع والأدوات</h3>
            <div class="grid grid-cols-2 gap-2">
              <button (click)="setMode('select')" [class.bg-emerald-100]="mode() === 'select'" [class.text-emerald-700]="mode() === 'select'" [class.border-emerald-300]="mode() === 'select'" class="flex flex-col items-center justify-center p-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition">
                <mat-icon>pan_tool</mat-icon>
                <span class="text-[10px] mt-1 font-bold">تحريك</span>
              </button>
              <button (click)="setMode('connect')" [class.bg-blue-100]="mode() === 'connect'" [class.text-blue-700]="mode() === 'connect'" [class.border-blue-300]="mode() === 'connect'" class="flex flex-col items-center justify-center p-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition relative">
                <mat-icon>insights</mat-icon>
                <span class="text-[10px] mt-1 font-bold">رسم كابل</span>
              </button>
              <button (click)="setMode('simulate')" [class.bg-amber-100]="mode() === 'simulate'" [class.text-amber-700]="mode() === 'simulate'" [class.border-amber-300]="mode() === 'simulate'" class="flex flex-col items-center justify-center p-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition">
                <mat-icon>send</mat-icon>
                <span class="text-[10px] mt-1 font-bold">إرسال</span>
              </button>
              <button (click)="setMode('toggle')" [class.bg-purple-100]="mode() === 'toggle'" [class.text-purple-700]="mode() === 'toggle'" [class.border-purple-300]="mode() === 'toggle'" class="flex flex-col items-center justify-center p-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition">
                <mat-icon>power_settings_new</mat-icon>
                <span class="text-[10px] mt-1 font-bold">عطل/شغل</span>
              </button>
              <button (click)="setMode('ping')" [class.bg-teal-100]="mode() === 'ping'" [class.text-teal-700]="mode() === 'ping'" [class.border-teal-300]="mode() === 'ping'" class="flex flex-col items-center justify-center p-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition">
                <mat-icon>sync_alt</mat-icon>
                <span class="text-[10px] mt-1 font-bold">اختبار Ping</span>
              </button>
              <button (click)="setMode('ipconfig')" [class.bg-indigo-100]="mode() === 'ipconfig'" [class.text-indigo-700]="mode() === 'ipconfig'" [class.border-indigo-300]="mode() === 'ipconfig'" class="flex flex-col items-center justify-center p-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition">
                <mat-icon>settings_ethernet</mat-icon>
                <span class="text-[10px] mt-1 font-bold">إعداد IP</span>
              </button>
              <button (click)="setMode('delete')" [class.bg-red-100]="mode() === 'delete'" [class.text-red-700]="mode() === 'delete'" [class.border-red-300]="mode() === 'delete'" class="col-span-2 flex flex-col items-center justify-center p-2 rounded-xl border border-slate-200 hover:bg-slate-100 transition">
                <mat-icon>delete</mat-icon>
                <span class="text-[10px] mt-1 font-bold">حذف أداة</span>
              </button>
            </div>
          </div>

          <!-- Cable Type Selection -->
          @if(mode() === 'connect') {
             <div class="bg-blue-50 border border-blue-100 p-2 rounded-lg flex justify-around animate-in fade-in slide-in-from-top-2">
                 <button (click)="cableType.set('straight')" [class.bg-blue-200]="cableType() === 'straight'" [class.font-bold]="cableType() === 'straight'" class="text-[10px] px-2 py-1 rounded text-blue-800 transition flex items-center gap-1">
                     <svg width="16" height="4" class="inline"><line x1="0" y1="2" x2="16" y2="2" stroke="currentColor" stroke-width="2"/></svg>
                     عادي
                 </button>
                 <button (click)="cableType.set('crossover')" [class.bg-blue-200]="cableType() === 'crossover'" [class.font-bold]="cableType() === 'crossover'" class="text-[10px] px-2 py-1 rounded text-blue-800 transition flex items-center gap-1">
                     <svg width="16" height="4" class="inline"><line x1="0" y1="2" x2="16" y2="2" stroke="currentColor" stroke-width="2" stroke-dasharray="4,2"/></svg>
                     تقاطعي
                 </button>
             </div>
          }

          <div>
            <h3 class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">مكتبة الأجهزة</h3>
            <div class="grid grid-cols-2 gap-2">
              <button (click)="addNode('router')" class="flex flex-col items-center justify-center p-3 bg-white rounded-xl border border-slate-200 hover:shadow-md hover:border-emerald-300 transition group">
                <mat-icon class="text-emerald-600 !w-8 !h-8 !text-3xl mb-2 group-hover:scale-110 transition-transform">router</mat-icon>
                <span class="text-xs font-bold text-slate-700">Router</span>
              </button>
              <button (click)="addNode('switch')" class="flex flex-col items-center justify-center p-3 bg-white rounded-xl border border-slate-200 hover:shadow-md hover:border-blue-300 transition group">
                <mat-icon class="text-blue-600 !w-8 !h-8 !text-3xl mb-2 group-hover:scale-110 transition-transform">device_hub</mat-icon>
                <span class="text-xs font-bold text-slate-700">Switch</span>
              </button>
              <button (click)="addNode('hub')" class="flex flex-col items-center justify-center p-3 bg-white rounded-xl border border-slate-200 hover:shadow-md hover:border-amber-300 transition group w-full col-span-2">
                <mat-icon class="text-amber-600 !w-8 !h-8 !text-3xl mb-2 group-hover:scale-110 transition-transform">hub</mat-icon>
                <span class="text-xs font-bold text-slate-700">Hub</span>
              </button>
              <button (click)="addNode('pc')" class="flex flex-col items-center justify-center p-3 bg-white rounded-xl border border-slate-200 hover:shadow-md hover:border-slate-400 transition group">
                <mat-icon class="text-slate-600 !w-8 !h-8 !text-3xl mb-2 group-hover:scale-110 transition-transform">computer</mat-icon>
                <span class="text-xs font-bold text-slate-700">PC</span>
              </button>
              <button (click)="addNode('server')" class="flex flex-col items-center justify-center p-3 bg-white rounded-xl border border-slate-200 hover:shadow-md hover:border-indigo-400 transition group">
                <mat-icon class="text-indigo-600 !w-8 !h-8 !text-3xl mb-2 group-hover:scale-110 transition-transform">dns</mat-icon>
                <span class="text-xs font-bold text-slate-700">Server</span>
              </button>
            </div>
          </div>

          <div class="mt-auto space-y-2">
             <div class="text-xs text-slate-500 mb-2 bg-slate-100 p-3 rounded-lg">
                <strong>تعليمات الاستخدام:</strong><br/>
                1. أضف جهازًا للبدء.<br/>
                2. لربط الأجهزة أو تعطيلها وتجربة الإرسال، استخدم الأدوات العلوية.
             </div>
             <div class="grid grid-cols-2 gap-2">
                <button (click)="saveState()" class="py-2 bg-white text-emerald-600 hover:bg-emerald-50 font-bold rounded-lg text-sm transition border border-emerald-200 flex items-center justify-center gap-1">
                   <mat-icon class="!w-4 !h-4 !text-base">save</mat-icon> حفظ
                </button>
                <button (click)="loadState()" class="py-2 bg-white text-blue-600 hover:bg-blue-50 font-bold rounded-lg text-sm transition border border-blue-200 flex items-center justify-center gap-1">
                   <mat-icon class="!w-4 !h-4 !text-base">folder_open</mat-icon> استرجاع
                </button>
             </div>
             <button (click)="clearAll()" class="w-full py-2 bg-red-50 text-red-600 hover:bg-red-100 font-bold rounded-lg text-sm transition border border-red-100 flex items-center justify-center gap-1">
                <mat-icon class="!w-4 !h-4 !text-base">delete_sweep</mat-icon> مسح مساحة العمل
             </button>
          </div>
        </div>

        <!-- Workspace Canvas -->
        <div class="flex-grow relative bg-slate-100 overflow-hidden touch-none" 
             #workspaceEl
             (pointermove)="onPointerMove($event)" 
             (pointerup)="onPointerUp()"
             (pointerleave)="onPointerUp()"
             style="background-image: radial-gradient(#cbd5e1 1px, transparent 1px); background-size: 20px 20px;">
          
          <svg class="absolute inset-0 w-full h-full pointer-events-none">
            <style>
              .dash-line {
                stroke-dasharray: 8,6;
                animation: dash 1s linear infinite;
                opacity: 0.8;
              }
              .dash-line-inactive {
                stroke-dasharray: 4,4;
                opacity: 0.3;
              }
              @keyframes dash {
                to { stroke-dashoffset: -14; }
              }
            </style>
            <!-- Draw Edges -->
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#10b981" />
                <stop offset="100%" stop-color="#3b82f6" />
              </linearGradient>
            </defs>
            @for(line of lines(); track line.id) {
              <line [attr.x1]="line.x1 + 32" [attr.y1]="line.y1 + 32" 
                    [attr.x2]="line.x2 + 32" [attr.y2]="line.y2 + 32" 
                    [attr.stroke]="line.status === 'active' ? (activePathEdges().has(line.id) ? '#f59e0b' : '#475569') : '#cbd5e1'" 
                    [attr.stroke-width]="activePathEdges().has(line.id) ? '4' : '3'"
                    [attr.stroke-dasharray]="line.cableType === 'crossover' ? '8,8' : 'none'"
                    [class.animate-pulse]="activePathEdges().has(line.id)"
                    class="transition-all duration-300 pointer-events-none" />
              <!-- Edge Control Overlay -->
              @if(mode() === 'delete') {
                <circle [attr.cx]="(line.x1 + line.x2)/2 + 32" [attr.cy]="(line.y1 + line.y2)/2 + 32" r="12" fill="#ef4444" class="cursor-pointer pointer-events-auto hover:fill-red-600 transition" (pointerdown)="deleteEdge(line.id, $event)"/>
                <text [attr.x]="(line.x1 + line.x2)/2 + 32" [attr.y]="(line.y1 + line.y2)/2 + 36" fill="white" font-size="12" text-anchor="middle" class="pointer-events-none">X</text>
              }
              @if(mode() === 'toggle') {
                <circle [attr.cx]="(line.x1 + line.x2)/2 + 32" [attr.cy]="(line.y1 + line.y2)/2 + 32" r="12" [attr.fill]="line.status === 'active' ? '#f59e0b' : '#10b981'" class="cursor-pointer pointer-events-auto hover:opacity-80 transition" (pointerdown)="toggleEdge(line.id, $event)"/>
                <text [attr.x]="(line.x1 + line.x2)/2 + 32" [attr.y]="(line.y1 + line.y2)/2 + 36" fill="white" font-size="12" text-anchor="middle" class="pointer-events-none">!</text>
              }
            }
            <!-- Drawing Line currently -->
            @if((mode() === 'connect' || mode() === 'simulate') && selectedNodeId() !== null && currentPointer()) {
               <line [attr.x1]="selectedNodeCenter()?.x" [attr.y1]="selectedNodeCenter()?.y"
                     [attr.x2]="currentPointer()?.x" [attr.y2]="currentPointer()?.y"
                     [attr.stroke]="mode() === 'simulate' ? '#f59e0b' : '#94a3b8'" stroke-width="2" stroke-dasharray="4,4" />
            }
          </svg>

          <!-- Packets -->
          @for(packet of packets(); track packet.id) {
            <div class="absolute w-6 h-6 flex items-center justify-center -ml-3 -mt-3 pointer-events-none z-10 transition-all duration-1000 ease-linear"
                 [style.left.px]="packet.x + 32" [style.top.px]="packet.y + 32">
               <mat-icon class="!w-6 !h-6 !text-2xl"
                         [ngClass]="packet.status === 'arrived' ? 'text-emerald-500' : (packet.status === 'failed' ? 'text-red-500 scale-125' : 'text-amber-500 animate-pulse')">
                  {{ packet.status === 'arrived' ? 'mark_email_read' : (packet.status === 'failed' ? 'cancel' : 'mail') }}
               </mat-icon>
            </div>
          }

          <!-- Nodes -->
          @for(node of nodes(); track node.id) {
             <div class="absolute w-16 h-16 flex flex-col items-center justify-start cursor-pointer select-none z-20"
                  [style.left.px]="node.x" [style.top.px]="node.y"
                  (pointerdown)="onPointerDown(node, $event)"
                  (dblclick)="node.status !== 'inactive' && openConfig(node)">
                  
                <div class="w-12 h-12 rounded-xl shadow-md flex items-center justify-center border-2 transition-transform relative"
                     [ngClass]="{
                       'bg-white border-emerald-500': node.type === 'router',
                       'bg-white border-blue-500': node.type === 'switch',
                       'bg-white border-amber-500': node.type === 'hub',
                       'bg-white border-slate-400': node.type === 'pc',
                       'bg-white border-indigo-500': node.type === 'server',
                       'ring-4 ring-emerald-300 scale-110': mode() === 'select' && selectedNodeId() === node.id,
                       'ring-4 ring-blue-300 scale-110': mode() === 'connect' && selectedNodeId() === node.id,
                       'ring-4 ring-amber-300 scale-110': mode() === 'simulate' && selectedNodeId() === node.id,
                       'bg-red-50 border-red-500 scale-110 animate-pulse': mode() === 'delete',
                       'ring-4 ring-purple-300 scale-110': mode() === 'toggle',
                       'ring-4 ring-teal-300 scale-110': mode() === 'ping' && selectedNodeId() === node.id,
                       'ring-4 ring-indigo-300 scale-110': mode() === 'ipconfig' && selectedNodeId() === node.id,
                       'opacity-50 grayscale': node.status === 'inactive'
                     }">
                     <mat-icon [class]="getIconColor(node.type) + ' pointer-events-none'">{{getIconName(node.type)}}</mat-icon>
                     
                     <!-- Status Indicator -->
                     @if(node.status === 'active' || node.status === undefined) {
                        <div class="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white shadow-sm" title="متصل"></div>
                     } @else {
                        <div class="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-slate-400 border-2 border-white shadow-sm" title="متوقف"></div>
                     }
                     <!-- Missing Config Indicator -->
                     @if(((node.type === 'pc' || node.type === 'server') && !node.ipAddress) || (node.type === 'router' && !node.gateway)) {
                        <div class="absolute -bottom-1.5 -left-1.5 w-4 h-4 rounded-full bg-amber-500 border-2 border-white shadow-sm flex items-center justify-center" title="إعدادات ناقصة"><mat-icon class="!text-[10px] !w-3 !h-3 text-white leading-none">priority_high</mat-icon></div>
                     }
                </div>
                <div class="flex flex-col items-center pointer-events-none mt-1">
                   <span class="text-[10px] font-bold text-slate-700 bg-white/90 px-1.5 py-0.5 rounded shadow-sm border border-slate-200 whitespace-nowrap">{{node.name}}</span>
                   <span class="text-[8px] font-mono text-slate-500 uppercase mt-0.5 bg-slate-50 px-1 rounded">{{node.type}}</span>
                </div>
             </div>
          }
          
          <!-- Configuration Modal -->
          @if(configNode()) {
             <div class="absolute inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <div class="bg-white rounded-2xl shadow-xl w-full max-w-lg border border-slate-200 overflow-hidden" (pointerdown)="$event.stopPropagation()">
                   <div class="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                       <div class="flex items-center gap-2">
                           <mat-icon class="text-slate-500">settings</mat-icon>
                           <h3 class="font-bold text-slate-800">إدارة الجهاز</h3>
                       </div>
                       <div class="flex gap-1 bg-slate-200/50 p-1 rounded-lg">
                           <button (click)="activeTab.set('config')" [class.bg-white]="activeTab() === 'config'" [class.shadow]="activeTab() === 'config'" class="px-3 py-1 text-xs font-bold rounded-md transition text-slate-700">الإعدادات</button>
                           @if(configNode()?.type === 'pc' || configNode()?.type === 'server' || configNode()?.type === 'router') {
                               <button (click)="activeTab.set('cli')" [class.bg-white]="activeTab() === 'cli'" [class.shadow]="activeTab() === 'cli'" class="px-3 py-1 text-xs font-bold rounded-md transition text-slate-700 flex items-center gap-1"><mat-icon class="!w-4 !h-4 text-sm scale-75">terminal</mat-icon>موجه الأوامر</button>
                           }
                       </div>
                   </div>
                   
                   @if(activeTab() === 'config') {
                   <div class="p-4 space-y-4">
                       <div>
                           <label class="block text-xs font-bold text-slate-700 mb-1">اسم الجهاز</label>
                           <input type="text" [value]="configNode()?.name" #nameInput class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-right" dir="rtl">
                       </div>
                       <div [class.hidden]="!(configNode()?.type === 'pc' || configNode()?.type === 'server')">
                             <label class="block text-xs font-bold text-slate-700 mb-1">عنوان المضيف (IP Address)</label>
                             <input type="text" [value]="configNode()?.ipAddress || ''" #ipInput placeholder="192.168.1.10" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-left font-mono" dir="ltr">
                             <p class="text-[10px] text-slate-500 mt-1">ترك العنوان فارغاً سيؤدي إلى فشل الإرسال.</p>
                       </div>
                       <div [class.hidden]="!(configNode()?.type === 'router')">
                             <label class="block text-xs font-bold text-slate-700 mb-1">عنوان البوابة (Gateway)</label>
                             <input type="text" [value]="configNode()?.gateway || ''" #gwInput placeholder="192.168.1.1" class="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-left font-mono" dir="ltr">
                             <p class="text-[10px] text-slate-500 mt-1">يجب إعداد البوابة لعمل الموجه بشكل صحيح.</p>
                       </div>
                       <div class="flex gap-2 pt-2">
                           <button (click)="saveConfig(nameInput.value, ipInput?.value, gwInput?.value)" class="flex-1 bg-emerald-600 text-white font-bold py-2 rounded-lg text-sm hover:bg-emerald-700 transition">حفظ التغييرات</button>
                           <button (click)="closeConfig()" class="flex-1 bg-slate-100 text-slate-700 font-bold py-2 rounded-lg text-sm hover:bg-slate-200 transition">إلغاء</button>
                       </div>
                   </div>
                   } @else {
                   <div class="bg-slate-900 text-emerald-400 font-mono text-[13px] p-4 h-64 overflow-y-auto flex flex-col cursor-text shadow-inner" dir="ltr" (click)="cliInput.focus()">
                       @for(msg of terminalHistory(); track $index) {
                           <div class="mb-1 leading-relaxed">
                               @if(msg.type === 'input') {
                                   <span class="text-slate-300 font-bold">C:\\&gt; </span><span class="text-white">{{msg.text}}</span>
                               } @else if(msg.type === 'error') {
                                   <span class="text-red-400">{{msg.text}}</span>
                               } @else {
                                   <span class="whitespace-pre-wrap">{{msg.text}}</span>
                               }
                           </div>
                       }
                       <div class="flex mt-2 items-center">
                           <span class="text-slate-300 font-bold mr-2 whitespace-nowrap">C:\\&gt;</span>
                           <input #cliInput type="text" (keydown.enter)="handleTerminalCommand(cliInput.value); cliInput.value = ''" class="flex-1 bg-transparent text-white outline-none border-none caret-white w-full" autocomplete="off" spellcheck="false" autofocus>
                       </div>
                   </div>
                   <div class="p-3 border-t border-slate-200 bg-slate-50 flex justify-end">
                       <button (click)="closeConfig()" class="bg-slate-200 text-slate-700 font-bold py-1.5 px-4 rounded-lg text-sm hover:bg-slate-300 transition">إغلاق</button>
                   </div>
                   }
                </div>
             </div>
          }

          <!-- Ping Results Modal -->
          @if(pingResult()) {
             <div class="absolute inset-0 bg-slate-900/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <div class="bg-black text-green-400 font-mono text-xs rounded-lg shadow-xl w-full max-w-md border border-slate-700 overflow-hidden" (pointerdown)="$event.stopPropagation()">
                    <div class="bg-slate-800 px-4 py-2 border-b border-slate-700 flex justify-between items-center text-slate-300 font-sans">
                        <span class="font-bold flex items-center gap-2 text-sm"><mat-icon class="!w-4 !h-4 text-sm scale-75">terminal</mat-icon> موجه الأوامر - {{ pingResult()?.source }}</span>
                        <button (click)="closePingResult()" class="hover:text-white transition"><mat-icon class="!w-4 !h-4 text-sm">close</mat-icon></button>
                    </div>
                    <div class="p-4 space-y-1 h-64 overflow-y-auto ltr" dir="ltr">
                       <div class="mb-2 text-white">C:\\Users\\User> ping {{ pingResult()?.targetIp }}</div>
                       @for(msg of pingResult()?.messages; track $index) {
                          <div [class.text-red-400]="msg === 'Request timed out.'">{{ msg }} &nbsp;</div>
                       }
                       <div class="mt-4 text-white">C:\\Users\\User> <span class="animate-pulse">_</span></div>
                    </div>
                </div>
             </div>
          }
          
          <!-- Message Toast -->
          @if(message()) {
            <div class="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-4 py-2 rounded-lg shadow-lg z-50 text-sm font-bold flex items-center gap-2 animate-in fade-in slide-in-from-top-4">
              <mat-icon class="!w-5 !h-5 !text-xl">info</mat-icon>
              {{message()}}
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class SimulatorComponent {
  nodes = signal<SimNode[]>([]);
  edges = signal<Edge[]>([]);
  packets = signal<Packet[]>([]);
  counter = 0;

  mode = signal<'select' | 'connect' | 'delete' | 'simulate' | 'toggle' | 'ping' | 'ipconfig'>('select');
  cableType = signal<'straight' | 'crossover'>('straight');
  selectedNodeId = signal<number | null>(null);
  
  draggingNodeId = signal<number | null>(null);
  dragOffset = { x: 0, y: 0 };
  
  currentPointer = signal<{x: number, y: number} | null>(null);
  message = signal<string | null>(null);
  
  pingResult = signal<PingResult | null>(null);

  closePingResult() {
      this.pingResult.set(null);
  }

  @ViewChild('workspaceEl') workspaceEl!: ElementRef<HTMLDivElement>;

  showMessage(msg: string) {
    this.message.set(msg);
    setTimeout(() => this.message.set(null), 3000);
  }

  activePathEdges = computed(() => {
    const active = new Set<number>();
    for (const p of this.packets()) {
      if (p.status === 'routing') {
        const nextIdx = p.currentNodeIndex + 1;
        if (nextIdx < p.path.length) {
          const from = p.path[p.currentNodeIndex];
          const to = p.path[nextIdx];
          const edge = this.edges().find(e => (e.from === from && e.to === to) || (e.to === from && e.from === to));
          if (edge) active.add(edge.id);
        }
      }
    }
    return active;
  });

  lines = computed(() => {
    return this.edges().map(e => {
       const fromNode = this.nodes().find(n => n.id === e.from);
       const toNode = this.nodes().find(n => n.id === e.to);
       if (!fromNode || !toNode) return null;
       return { x1: fromNode.x, y1: fromNode.y, x2: toNode.x, y2: toNode.y, id: e.id, status: e.status || 'active', cableType: e.cableType || 'straight', from: e.from, to: e.to };
    }).filter(l => !!l) as {x1: number, y1: number, x2: number, y2: number, id: number, status: string, cableType: string, from: number, to: number}[];
  });
  
  selectedNodeCenter = computed(() => {
     const id = this.selectedNodeId();
     if (id === null) return null;
     const node = this.nodes().find(n => n.id === id);
     if (!node) return null;
     return { x: node.x + 32, y: node.y + 32 };
  });

  setMode(m: 'select' | 'connect' | 'delete' | 'simulate' | 'toggle' | 'ping' | 'ipconfig') {
    this.mode.set(m);
    this.selectedNodeId.set(null);
    this.currentPointer.set(null);
  }

  getIconName(type: NodeCategory) {
    switch (type) {
      case 'router': return 'router';
      case 'switch': return 'device_hub';
      case 'hub': return 'hub';
      case 'pc': return 'computer';
      case 'server': return 'dns';
    }
  }

  getIconColor(type: NodeCategory) {
    switch (type) {
      case 'router': return 'text-emerald-600';
      case 'switch': return 'text-blue-600';
      case 'hub': return 'text-amber-600';
      case 'pc': return 'text-slate-600';
      case 'server': return 'text-indigo-600';
    }
  }

  addNode(type: NodeCategory) {
    this.counter++;
    const namePrefix = type.charAt(0).toUpperCase() + type.slice(1);
    this.nodes.update(ns => [...ns, {
      id: this.counter,
      type,
      name: `${namePrefix} ${this.counter}`,
      x: 100 + (ns.length * 30 % 300),
      y: 100 + (ns.length * 30 % 300),
      status: 'active'
    }]);
    this.setMode('select');
  }

  deleteNode(id: number) {
    this.nodes.update(ns => ns.filter(n => n.id !== id));
    this.edges.update(es => es.filter(e => e.from !== id && e.to !== id));
  }
  
  deleteEdge(id: number, event: Event) {
    event.stopPropagation();
    this.edges.update(es => es.filter(e => e.id !== id));
  }

  toggleEdge(id: number, event: Event) {
    event.stopPropagation();
    this.edges.update(es => es.map(e => e.id === id ? { ...e, status: e.status === 'inactive' ? 'active' : 'inactive' } : e));
  }

  onPointerDown(node: SimNode, event: PointerEvent) {
    event.preventDefault();
    event.stopPropagation();
    
    if (this.mode() === 'delete') {
      this.deleteNode(node.id);
      return;
    }
    
    if (this.mode() === 'toggle') {
      this.nodes.update(ns => ns.map(n => n.id === node.id ? { ...n, status: n.status === 'inactive' ? 'active' : 'inactive' } : n));
      return;
    }

    if (this.mode() === 'ipconfig') {
      this.openConfig(node);
      return;
    }

    // Ignore inactive nodes for connecting and simulating
    if (node.status === 'inactive') return;

    if (this.mode() === 'connect' || this.mode() === 'simulate' || this.mode() === 'ping') {
      const currentSelected = this.selectedNodeId();
      if (currentSelected === null) {
        this.selectedNodeId.set(node.id);
        if (this.mode() === 'simulate' || this.mode() === 'ping') {
           this.updateCurrentPointer(event);
        } else {
           this.updateCurrentPointer(event);
        }
      } else {
        if (currentSelected !== node.id) {
          if (this.mode() === 'connect') {
            const exists = this.edges().some(e => 
               (e.from === currentSelected && e.to === node.id) || 
               (e.to === currentSelected && e.from === node.id)
            );
            if (!exists) {
              this.counter++;
              this.edges.update(es => [...es, {
                id: this.counter,
                from: currentSelected,
                to: node.id,
                status: 'active',
                cableType: this.cableType()
              }]);
            }
          } else if (this.mode() === 'simulate') {
            const path = this.findPath(currentSelected, node.id);
            if (path) {
              this.startPacketSimulation(path);
            } else {
              this.showMessage('لا يوجد اتصال بين هذين الجهازين.');
            }
          } else if (this.mode() === 'ping') {
            const path = this.findPath(currentSelected, node.id);
            this.executePing(currentSelected, node.id, path);
          }
        }
        this.selectedNodeId.set(null);
        this.currentPointer.set(null);
      }
      return;
    }

    // Select mode: drag
    this.draggingNodeId.set(node.id);
    const wsRect = this.workspaceEl.nativeElement.getBoundingClientRect();
    const pointerX = event.clientX - wsRect.left;
    const pointerY = event.clientY - wsRect.top;
    
    this.dragOffset = {
       x: pointerX - node.x,
       y: pointerY - node.y
    };
    
    (event.target as HTMLElement).setPointerCapture(event.pointerId);
  }

  onPointerMove(event: PointerEvent) {
    if (this.mode() === 'connect' && this.selectedNodeId() !== null) {
       this.updateCurrentPointer(event);
    }
    
    const dragId = this.draggingNodeId();
    if (dragId !== null && this.mode() === 'select') {
       const wsRect = this.workspaceEl.nativeElement.getBoundingClientRect();
       const pointerX = event.clientX - wsRect.left;
       const pointerY = event.clientY - wsRect.top;
       
       let newX = pointerX - this.dragOffset.x;
       let newY = pointerY - this.dragOffset.y;
       
       newX = Math.max(0, Math.min(newX, wsRect.width - 64));
       newY = Math.max(0, Math.min(newY, wsRect.height - 64));
       
       this.nodes.update(ns => ns.map(n => n.id === dragId ? { ...n, x: newX, y: newY } : n));
    }
  }

  configNode = signal<SimNode | null>(null);
  activeTab = signal<'config' | 'cli'>('config');
  terminalHistory = signal<{type: 'input'|'output'|'error', text: string}[]>([]);
  terminalInput = signal<string>('');

  closeConfig() {
     this.configNode.set(null);
  }

  openConfig(node: SimNode) {
     if (this.mode() !== 'delete') {
         this.configNode.set(node);
         this.activeTab.set('config');
         this.terminalHistory.set([
            {type: 'output', text: `Cisco Packet Tracer Command Line Interface`}
         ]);
     }
  }

  handleTerminalCommand(cmd: string) {
     const node = this.configNode();
     if (!node) return;
     const command = cmd.trim();
     if (!command) return;

     this.terminalHistory.update(h => [...h, {type: 'input', text: command}]);

     const parts = command.split(' ');
     const baseCmd = parts[0].toLowerCase();

     if (baseCmd === 'ipconfig') {
        const ip = node.ipAddress || '0.0.0.0';
        const gw = node.gateway || '0.0.0.0';
        const type = node.type.toUpperCase();
        this.terminalHistory.update(h => [...h, 
           {type: 'output', text: `${type} IP Configuration`},
           {type: 'output', text: `   IP Address......................: ${ip}`},
           {type: 'output', text: `   Default Gateway.................: ${gw}`}
        ]);
     } else if (baseCmd === 'ping') {
        const targetIp = parts[1];
        if (!targetIp) {
            this.terminalHistory.update(h => [...h, {type: 'error', text: 'Ping request could not find host. Please check the name and try again.'}]);
            return;
        }

        const targetNode = this.nodes().find(n => n.ipAddress === targetIp || n.name === targetIp);
        if (!targetNode) {
            this.terminalHistory.update(h => [...h, 
               {type: 'output', text: `Pinging ${targetIp} with 32 bytes of data:`},
               {type: 'error', text: 'Request timed out.'},
               {type: 'error', text: 'Request timed out.'},
               {type: 'error', text: 'Request timed out.'},
               {type: 'error', text: 'Request timed out.'}
            ]);
            return;
        }

        const path = this.findPath(node.id, targetNode.id);
        
        let willFail = false;
        if (!node.ipAddress && (node.type === 'pc' || node.type === 'server')) willFail = true;
        if (!targetNode.ipAddress && (targetNode.type === 'pc' || targetNode.type === 'server')) willFail = true;
        if (!path || path.length === 0) willFail = true;
        if (path) {
          for (const nodeId of path) {
             const n = this.nodes().find(n => n.id === nodeId);
             if (n && n.status === 'inactive') willFail = true;
             if (n && n.type === 'router' && !n.gateway) willFail = true;
          }
        }
        if (!willFail && Math.random() < 0.1) willFail = true;

        this.terminalHistory.update(h => [...h, {type: 'output', text: `Pinging ${targetIp} with 32 bytes of data:`}]);

        const printLine = (text: string, isError = false, delay: number) => {
            return new Promise<void>(resolve => {
                setTimeout(() => {
                    this.terminalHistory.update(h => [...h, {type: isError ? 'error' : 'output', text}]);
                    resolve();
                }, delay);
            });
        };

        (async () => {
             if (willFail) {
                 await printLine('Request timed out.', true, 800);
                 await printLine('Request timed out.', true, 800);
                 await printLine('Request timed out.', true, 800);
                 await printLine('Request timed out.', true, 800);
                 await printLine('', false, 100);
                 await printLine(`Ping statistics for ${targetIp}:`, false, 50);
                 await printLine(`    Packets: Sent = 4, Received = 0, Lost = 4 (100% loss)`, false, 50);
             } else {
                 const latency = path!.length * 10 + Math.floor(Math.random() * 5);
                 await printLine(`Reply from ${targetIp}: bytes=32 time=${latency}ms TTL=128`, false, 800);
                 await printLine(`Reply from ${targetIp}: bytes=32 time=${latency+1}ms TTL=128`, false, 800);
                 await printLine(`Reply from ${targetIp}: bytes=32 time=${latency-1}ms TTL=128`, false, 800);
                 await printLine(`Reply from ${targetIp}: bytes=32 time=${latency+2}ms TTL=128`, false, 800);
                 await printLine('', false, 100);
                 await printLine(`Ping statistics for ${targetIp}:`, false, 50);
                 await printLine(`    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss)`, false, 50);
                 await printLine(`Approximate round trip times in milli-seconds:`, false, 50);
                 await printLine(`    Minimum = ${latency-1}ms, Maximum = ${latency+2}ms, Average = ${latency}ms`, false, 50);
             }
        })();
     } else if (baseCmd === 'cls' || baseCmd === 'clear') {
        this.terminalHistory.set([{type: 'output', text: `Cisco Packet Tracer Command Line Interface`}]);
     } else {
        this.terminalHistory.update(h => [...h, {type: 'error', text: `'${baseCmd}' is not recognized as an internal or external command, operable program or batch file.`}]);
     }
  }

  saveConfig(name: string, ipAddress?: string, gateway?: string) {
     const id = this.configNode()?.id;
     if (id !== undefined) {
        this.nodes.update(ns => ns.map(n => n.id === id ? { ...n, name, ipAddress, gateway } : n));
     }
     this.closeConfig();
  }

  updateCurrentPointer(event: PointerEvent) {
       const wsRect = this.workspaceEl.nativeElement.getBoundingClientRect();
       this.currentPointer.set({
          x: event.clientX - wsRect.left,
          y: event.clientY - wsRect.top
       });
  }

  executePing(sourceId: number, targetId: number, path: number[] | null) {
    const src = this.nodes().find(n => n.id === sourceId);
    const tgt = this.nodes().find(n => n.id === targetId);
    if (!src || !tgt) return;

    const targetIpOrName = tgt.ipAddress || tgt.name;
    const results: string[] = [];
    results.push(`Pinging ${targetIpOrName} with 32 bytes of data:`);
    
    let success = false;
    let latency = 0;

    let willFail = false;
    if (!src.ipAddress && (src.type === 'pc' || src.type === 'server')) willFail = true;
    if (!tgt.ipAddress && (tgt.type === 'pc' || tgt.type === 'server')) willFail = true;

    if (!path || path.length === 0) willFail = true;

    if (path) {
      for (const nodeId of path) {
         const n = this.nodes().find(n => n.id === nodeId);
         if (n && n.status === 'inactive') willFail = true;
         if (n && n.type === 'router' && !n.gateway) willFail = true;
      }
    }

    if (!willFail && Math.random() < 0.1) {
       willFail = true;
    }

    if (willFail) {
        results.push('Request timed out.');
        results.push('Request timed out.');
        results.push('Request timed out.');
        results.push('Request timed out.');
        results.push('');
        results.push(`Ping statistics for ${targetIpOrName}:`);
        results.push(`    Packets: Sent = 4, Received = 0, Lost = 4 (100% loss)`);
    } else {
        success = true;
        latency = path!.length * 10 + Math.floor(Math.random() * 5);
        results.push(`Reply from ${targetIpOrName}: bytes=32 time=${latency}ms TTL=128`);
        results.push(`Reply from ${targetIpOrName}: bytes=32 time=${latency+1}ms TTL=128`);
        results.push(`Reply from ${targetIpOrName}: bytes=32 time=${latency-1}ms TTL=128`);
        results.push(`Reply from ${targetIpOrName}: bytes=32 time=${latency+2}ms TTL=128`);
        results.push('');
        results.push(`Ping statistics for ${targetIpOrName}:`);
        results.push(`    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss)`);
        results.push(`Approximate round trip times in milli-seconds:`);
        results.push(`    Minimum = ${latency-1}ms, Maximum = ${latency+2}ms, Average = ${latency}ms`);
    }

    this.pingResult.set({
      source: src.name,
      target: tgt.name,
      targetIp: targetIpOrName,
      success,
      latency,
      messages: results
    });

    this.setMode('select');
  }

  findPath(start: number, end: number): number[] | null {
    const startNode = this.nodes().find(n => n.id === start);
    const endNode = this.nodes().find(n => n.id === end);
    if (startNode?.status === 'inactive' || endNode?.status === 'inactive') return null;

    const adj = new Map<number, number[]>();
    for (const e of this.edges()) {
      if (e.status === 'inactive') continue; // Skip broken links
      
      const nFrom = this.nodes().find(n => n.id === e.from);
      const nTo = this.nodes().find(n => n.id === e.to);
      if (nFrom?.status === 'inactive' || nTo?.status === 'inactive') continue; // Skip broken nodes

      if (!adj.has(e.from)) adj.set(e.from, []);
      if (!adj.has(e.to)) adj.set(e.to, []);
      adj.get(e.from)!.push(e.to);
      adj.get(e.to)!.push(e.from);
    }

    const queue: number[][] = [[start]];
    const visited = new Set<number>([start]);

    while (queue.length > 0) {
      const path = queue.shift()!;
      const node = path[path.length - 1];

      if (node === end) {
        return path;
      }

      const neighbors = adj.get(node) || [];
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push([...path, neighbor]);
        }
      }
    }
    return null;
  }

  startPacketSimulation(path: number[]) {
    const id = Math.random();
    const startNode = this.nodes().find(n => n.id === path[0]);
    const endNode = this.nodes().find(n => n.id === path[path.length - 1]);
    if (!startNode || !endNode) return;

    let willFail = false;
    let failReason = '';
    
    // Check missing configs in path
    for (const nodeId of path) {
       const n = this.nodes().find(n => n.id === nodeId);
       if (n) {
          if ((n.type === 'pc' || n.type === 'server') && !n.ipAddress) {
             willFail = true;
             failReason = n.name;
             break;
          }
          if (n.type === 'router' && !n.gateway) {
             willFail = true;
             failReason = n.name;
             break;
          }
       }
    }

    if (!willFail && Math.random() < 0.2) { // 20% chance of random failure (congestion)
       willFail = true;
       failReason = 'network';
    }

    this.packets.update(ps => [...ps, {
      id,
      path: [...path],
      currentNodeIndex: 0,
      x: startNode.x,
      y: startNode.y,
      status: 'routing',
      willFail
    }]);

    this.movePacket(id, failReason);
  }

  movePacket(packetId: number, failReason: string) {
    setTimeout(() => {
      const packet = this.packets().find(p => p.id === packetId);
      if (!packet) return;

      const nextIndex = packet.currentNodeIndex + 1;
      
      // Simulate failure at halfway point or slightly before end if willFail
      if (packet.willFail && nextIndex >= packet.path.length / 2) {
         this.packets.update(ps => ps.map(p => p.id === packetId ? { ...p, status: 'failed' } : p));
         if (failReason === 'network') {
            this.showMessage('فشل الإرسال: ازدحام في الشبكة، حدث فقدان للحزم!');
         } else {
            this.showMessage(`فشل الإرسال: الجهاز ${failReason} يفتقد لإعدادات الشبكة!`);
         }
         setTimeout(() => {
           this.packets.update(ps => ps.filter(p => p.id !== packetId));
         }, 1500);
         return;
      }

      if (nextIndex >= packet.path.length) {
        this.packets.update(ps => ps.map(p => p.id === packetId ? { ...p, status: 'arrived' } : p));
        setTimeout(() => {
          this.packets.update(ps => ps.filter(p => p.id !== packetId));
        }, 1500);
        return;
      }

      const nextNodeId = packet.path[nextIndex];
      const nextNode = this.nodes().find(n => n.id === nextNodeId);
      if (!nextNode) return;

      this.packets.update(ps => ps.map(p => p.id === packetId ? {
        ...p,
        currentNodeIndex: nextIndex,
        x: nextNode.x,
        y: nextNode.y
      } : p));

      this.movePacket(packetId, failReason);
    }, 1000);
  }

  onPointerUp() {
    this.draggingNodeId.set(null);
  }
  
  saveState() {
    const state = {
      nodes: this.nodes(),
      edges: this.edges(),
      counter: this.counter
    };
    try {
      localStorage.setItem('network_sim_state', JSON.stringify(state));
      this.showMessage('تم حفظ المحاكاة بنجاح.');
    } catch(e) {
      this.showMessage('حدث مشكلة أثناء الحفظ.');
    }
  }

  loadState() {
    try {
      const saved = localStorage.getItem('network_sim_state');
      if (saved) {
        const state = JSON.parse(saved);
        this.nodes.set(state.nodes || []);
        this.edges.set(state.edges || []);
        this.counter = state.counter || 0;
        this.packets.set([]);
        this.setMode('select');
        this.showMessage('تم استرجاع المحاكاة بنجاح.');
      } else {
        this.showMessage('لا يوجد حالة محفوظة سابقة.');
      }
    } catch(e) {
      this.showMessage('حدث مشكلة أثناء الاسترجاع.');
    }
  }

  clearAll() {
    if(confirm('هل أنت متأكد من مسح مساحة العمل بالكامل؟')) {
       this.nodes.set([]);
       this.edges.set([]);
       this.packets.set([]);
       this.setMode('select');
    }
  }
}

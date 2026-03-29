'use client';
import { useState } from 'react';

export default function DemoTablet() {
  const [view, setView] = useState('pitch'); // pitch, upload, client, dashboard
  const [product, setProduct] = useState({
    name: '',
    price: '',
    store: 'Tu Local',
    image: null
  });

  // Datos reales de tu encuesta para el "Pitch"
  const surveyStats = [
    { label: "Interés en Victoria", value: "84%", desc: "quiere usar la web" },
    { label: "Retiro en tienda", value: "89%", desc: "prefiere venir al local" },
    { label: "El problema", value: "30%", desc: "no sabe si usted tiene stock" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      
      {/* VISTA 1: EL PITCH (Los datos de tu encuesta) */}
      {view === 'pitch' && (
        <div className="max-w-xl mx-auto text-center pt-10 animate-in fade-in zoom-in duration-500">
          <span className="bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest">
            Vitrina Victoria 🏔️
          </span>
          <h1 className="text-4xl font-black mt-6 leading-tight">Vende más sin moverte de tu local</h1>
          <p className="text-slate-500 mt-4 text-lg">Encuestamos a 40 vecinos y esto fue lo que dijeron:</p>
          
          <div className="grid grid-cols-1 gap-4 mt-8">
            {surveyStats.map((s, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-6">
                <div className="text-3xl font-black text-indigo-600">{s.value}</div>
                <div className="text-left text-sm font-medium text-slate-600 uppercase tracking-tight">{s.desc}</div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => setView('upload')}
            className="mt-10 w-full bg-indigo-600 text-white py-6 rounded-3xl font-black text-xl shadow-xl shadow-indigo-200 active:scale-95 transition-all"
          >
            Ver cómo funciona 🚀
          </button>
        </div>
      )}

      {/* VISTA 2: SIMULACIÓN DE SUBIDA */}
      {view === 'upload' && (
        <div className="max-w-md mx-auto bg-white p-8 rounded-[40px] shadow-2xl border border-slate-100 mt-4 animate-in slide-in-from-bottom duration-500">
          <h2 className="text-2xl font-black mb-8">Subida Express ⚡</h2>
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase ml-2">Nombre del producto</label>
              <input 
                type="text" 
                placeholder="Ej: Carta One Piece OP-05"
                className="w-full bg-slate-50 border-none rounded-2xl p-4 text-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                onChange={(e) => setProduct({...product, name: e.target.value})}
              />
            </div>
            <div>
              <label className="text-[10px] font-bold text-slate-400 uppercase ml-2">Precio de Venta</label>
              <input 
                type="number" 
                placeholder="$0"
                className="w-full bg-slate-50 border-none rounded-2xl p-4 text-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                onChange={(e) => setProduct({...product, price: e.target.value})}
              />
            </div>
            
            <div className="bg-slate-100 border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center group cursor-pointer">
              <span className="text-5xl group-active:scale-125 transition-transform block">📸</span>
              <p className="text-[10px] font-bold text-slate-400 mt-4 uppercase">Tocar para sacar foto</p>
            </div>

            <button 
              onClick={() => setView('client')}
              className="w-full bg-green-500 text-white py-5 rounded-3xl font-black text-xl shadow-lg shadow-green-100 active:scale-95 transition-all"
            >
              Publicar ahora
            </button>
          </div>
        </div>
      )}

      {/* VISTA 3: CÓMO LO VE EL CLIENTE */}
      {view === 'client' && (
        <div className="max-w-md mx-auto text-center animate-in fade-in duration-700">
          <div className="bg-green-100 text-green-700 p-4 rounded-2xl mb-8 font-bold border border-green-200 text-sm">
            ✅ ¡Ya está en vivo para todo Victoria!
          </div>

          <div className="bg-white rounded-[32px] overflow-hidden shadow-2xl border border-slate-100 text-left">
             <div className="w-full h-56 bg-slate-200 flex items-center justify-center text-slate-400 italic">
               [Foto real del producto]
             </div>
             <div className="p-6">
                <span className="text-[10px] bg-indigo-600 text-white px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                  {product.store}
                </span>
                <h3 className="text-2xl font-black mt-3">{product.name || "Producto de Ejemplo"}</h3>
                <div className="mt-6 flex justify-between items-center">
                   <span className="text-3xl font-black text-green-600">${Number(product.price).toLocaleString('es-CL')}</span>
                   <button className="bg-orange-500 text-white p-4 rounded-2xl font-bold shadow-lg shadow-orange-100">
                     Añadir al Carrito 🛒
                   </button>
                </div>
             </div>
          </div>

          <button 
            onClick={() => setView('dashboard')}
            className="mt-12 w-full bg-slate-900 text-white py-4 rounded-2xl font-bold active:scale-95 transition-all"
          >
            Ver mis ganancias 📊
          </button>
        </div>
      )}

      {/* VISTA 4: EL DASHBOARD DE GANANCIAS (Matemática del 10%) */}
      {view === 'dashboard' && (
        <div className="max-w-md mx-auto animate-in slide-in-from-right duration-500">
          <h2 className="text-2xl font-black mb-6">Tu Resumen de Ventas</h2>
          
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
               <p className="text-[10px] font-bold text-slate-400 uppercase">Venta Total</p>
               <p className="text-3xl font-black">${Number(product.price).toLocaleString('es-CL')}</p>
            </div>
            
            <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100 shadow-sm">
               <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Comisión Plataforma (10%)</p>
               <p className="text-3xl font-black text-indigo-600">${(Number(product.price) * 0.1).toLocaleString('es-CL')}</p>
            </div>

            <div className="bg-green-600 p-8 rounded-[40px] text-white shadow-xl shadow-green-100 text-center">
               <p className="text-xs font-bold uppercase opacity-80">Para tu bolsillo</p>
               <p className="text-5xl font-black mt-2">${(Number(product.price) * 0.9).toLocaleString('es-CL')}</p>
               <p className="text-[10px] mt-4 opacity-70 italic font-medium">Usted no paga nada por adelantado, solo por venta realizada.</p>
            </div>
          </div>

          <button 
            onClick={() => setView('pitch')}
            className="mt-10 w-full text-slate-400 font-bold hover:text-indigo-600 transition text-sm"
          >
            Reiniciar Demo
          </button>
        </div>
      )}

    </div>
  );
}
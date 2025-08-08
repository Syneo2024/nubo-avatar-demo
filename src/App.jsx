import React, { useMemo, useState } from "react";
import { ShoppingCart, Plus, Minus, Trash2, CheckCircle2, Sparkles, Mic, Volume2, X } from "lucide-react";

const PRODUCTS = [
  { id: "cam-ptz-5mp", name: "Cámara PTZ 5MP Wi‑Fi", price: 259999, tag: "Recomendada",
    desc: "PTZ con zoom óptico 5x, audio bidireccional, visión nocturna.",
    img: "data:image/svg+xml;utf8,\
      <svg xmlns='http://www.w3.org/2000/svg' width='240' height='160'>\
        <rect width='100%' height='100%' rx='16' fill='%23e6f2ff'/>\
        <circle cx='80' cy='80' r='38' fill='%23224488'/>\
        <rect x='120' y='52' width='80' height='56' rx='12' fill='%234477dd'/>\
        <circle cx='80' cy='80' r='10' fill='white'/>\
      </svg>", attrs: ["5MP", "PTZ", "Wi‑Fi", "Audio"] },
  { id: "kit-seg-hogar", name: "Kit Hogar Inteligente", price: 189999, tag: "Pack",
    desc: "Cámara mini + sensor puerta + sirena. Ideal inicio.",
    img: "data:image/svg+xml;utf8,\
      <svg xmlns='http://www.w3.org/2000/svg' width='240' height='160'>\
        <rect width='100%' height='100%' rx='16' fill='%23fff4e6'/>\
        <rect x='24' y='28' width='72' height='72' rx='12' fill='%23ff7a59'/>\
        <rect x='112' y='48' width='104' height='40' rx='10' fill='%23ffb088'/>\
      </svg>", attrs: ["Kit", "Wi‑Fi"] },
  { id: "sd-128", name: "MicroSD 128GB U3", price: 24500, tag: "Accesorio",
    desc: "Almacenamiento local para grabación continua.",
    img: "data:image/svg+xml;utf8,\
      <svg xmlns='http://www.w3.org/2000/svg' width='240' height='160'>\
        <rect width='100%' height='100%' rx='16' fill='%23eef7f0'/>\
        <rect x='60' y='36' width='120' height='88' rx='12' fill='%2328a745'/>\
        <rect x='76' y='52' width='88' height='56' rx='8' fill='white'/>\
      </svg>", attrs: ["Accesorio"] },
  { id: "montaje-pro", name: "Instalación Profesional", price: 89999, tag: "Servicio",
    desc: "Visita técnica y puesta en marcha garantizada.",
    img: "data:image/svg+xml;utf8,\
      <svg xmlns='http://www.w3.org/2000/svg' width='240' height='160'>\
        <rect width='100%' height='100%' rx='16' fill='%23eef0ff'/>\
        <path d='M30,120 L210,120' stroke='%234455ee' stroke-width='14' stroke-linecap='round'/>\
        <circle cx='90' cy='70' r='18' fill='%234455ee'/>\
        <rect x='108' y='62' width='84' height='16' rx='8' fill='%234455ee'/>\
      </svg>", attrs: ["Servicio"] },
];

function formatARS(n) {
  try {
    return n.toLocaleString("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });
  } catch {
    return "$ " + Math.round(n).toLocaleString("es-AR");
  }
}

function AvatarBubble({ children }) {
  return (
    <div className="flex items-start gap-3">
      <div className="relative w-16 h-16 shrink-0">
        <div className="avatar-blob absolute inset-0 rounded-full" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-8 h-8">
            <div className="eye left" />
            <div className="eye right" />
            <div className="smile" />
          </div>
        </div>
      </div>
      <div className="bg-white/90 backdrop-blur-sm border border-slate-200 rounded-2xl p-4 shadow-sm max-w-xl">
        <div className="text-sm text-slate-600">{children}</div>
      </div>
    </div>
  );
}

function UserBubble({ children }) {
  return (
    <div className="flex justify-end">
      <div className="bg-emerald-600 text-white rounded-2xl p-3 text-sm shadow-sm max-w-xl">
        {children}
      </div>
    </div>
  );
}

function ProductCard({ p, onAdd }) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm hover:shadow-md transition">
      <div className="flex gap-4">
        <img src={p.img} alt={p.name} className="w-32 h-24 rounded-xl object-cover" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold truncate">{p.name}</h3>
            {p.tag && (<span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 border text-emerald-700">{p.tag}</span>)}
          </div>
          <p className="text-sm text-slate-600 line-clamp-2">{p.desc}</p>
          <div className="mt-2 flex items-center justify-between">
            <div className="font-bold">{formatARS(p.price)}</div>
            <button onClick={() => onAdd(p)} className="inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-sm hover:bg-slate-50">
              <Plus className="w-4 h-4" /> Añadir
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-1">
            {p.attrs.map((a) => (<span key={a} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-50 border text-slate-500">{a}</span>))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniCart({ items, onInc, onDec, onRemove, onCheckout }) {
  const total = items.reduce((s, it) => s + it.price * it.qty, 0);
  return (
    <div className="rounded-2xl border bg-white/90 backdrop-blur p-4 shadow-sm">
      <div className="flex items-center gap-2 mb-2">
        <ShoppingCart className="w-5 h-5" />
        <h4 className="font-semibold">Carrito</h4>
      </div>
      {items.length === 0 ? (
        <p className="text-sm text-slate-600">Vacío por ahora.</p>
      ) : (
        <div className="space-y-3">
          {items.map((it) => (
            <div key={it.id} className="flex items-center justify-between gap-2">
              <span className="text-sm truncate">{it.name}</span>
              <div className="flex items-center gap-2">
                <button onClick={() => onDec(it.id)} className="rounded-lg border p-1"><Minus className="w-4 h-4"/></button>
                <span className="text-sm w-6 text-center">{it.qty}</span>
                <button onClick={() => onInc(it.id)} className="rounded-lg border p-1"><Plus className="w-4 h-4"/></button>
                <span className="text-sm w-24 text-right">{formatARS(it.price * it.qty)}</span>
                <button onClick={() => onRemove(it.id)} className="rounded-lg border p-1"><Trash2 className="w-4 h-4"/></button>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between pt-2 border-t">
            <span className="font-semibold">Total</span>
            <span className="font-bold">{formatARS(total)}</span>
          </div>
          <button onClick={onCheckout} className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 text-white py-2 hover:bg-emerald-700">
            <CheckCircle2 className="w-5 h-5"/> Pagar
          </button>
        </div>
      )}
    </div>
  );
}

const steps = [
  { id: "saludo", text: (<>
      ¡Hola! Soy <b>Nubo</b>, tu asistente. ¿Qué querés hacer hoy?
      <div className="mt-3 flex flex-wrap gap-2"><Chip>Ver cámaras</Chip><Chip>Armar un kit</Chip><Chip>Accesorios</Chip></div>
    </>) },
  { id: "preferencia", text: (<>
      Perfecto. ¿Buscás <b>Wi‑Fi</b> o con <b>grabación local</b>? También puedo sugerirte instalación.
      <div className="mt-3 flex flex-wrap gap-2"><Chip>Wi‑Fi</Chip><Chip>Grabación local</Chip><Chip>Con instalación</Chip></div>
    </>) },
  { id: "ofertas", text: (<>Te propongo tres opciones: <b>buena, mejor y premium</b>. Podés sumar accesorios.</>) },
];

function Chip({ children, onClick }) {
  return <button onClick={onClick} className="text-xs px-3 py-1 rounded-full border bg-white hover:bg-slate-50">{children}</button>;
}

function CheckoutModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold">Pagar</h3>
          <button onClick={onClose} className="rounded-lg border p-1"><X className="w-4 h-4"/></button>
        </div>
        <p className="text-sm text-slate-600">Demo: aquí iría el link/QR de pago (Mercado Pago).</p>
        <div className="mt-4 rounded-xl border p-4 text-center">
          <div className="mx-auto h-32 w-32 rounded-lg border grid place-items-center">
            <Sparkles className="w-10 h-10"/>
          </div>
          <p className="mt-2 text-sm text-slate-600">QR de ejemplo</p>
        </div>
        <button onClick={onClose} className="mt-4 w-full rounded-xl bg-emerald-600 text-white py-2 hover:bg-emerald-700">Entendido</button>
      </div>
    </div>
  );
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [chatStep, setChatStep] = useState(0);
  const [openCheckout, setOpenCheckout] = useState(false);

  const addToCart = (p) => {
    setCart((prev) => {
      const ex = prev.find((x) => x.id === p.id);
      if (ex) return prev.map((x) => (x.id === p.id ? { ...x, qty: x.qty + 1 } : x));
      return [...prev, { id: p.id, name: p.name, price: p.price, qty: 1 }];
    });
  };
  const inc = (id) => setCart((prev) => prev.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x)));
  const dec = (id) => setCart((prev) => prev.map((x) => (x.id === id ? { ...x, qty: Math.max(1, x.qty - 1) } : x)));
  const remove = (id) => setCart((prev) => prev.filter((x) => x.id !== id));
  const proceed = () => setChatStep((s) => Math.min(s + 1, steps.length - 1));

  const filtered = useMemo(() => {
    if (chatStep === 0) return PRODUCTS.filter(p => ["cam-ptz-5mp","kit-seg-hogar"].includes(p.id));
    if (chatStep === 1) return PRODUCTS.filter(p => ["cam-ptz-5mp","sd-128"].includes(p.id));
    return PRODUCTS;
  }, [chatStep]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-slate-100 text-slate-900 p-4 sm:p-8">
      <style>{`
        .avatar-blob { background: radial-gradient(120px 80px at 50% 40%, #d1fae5 0%, #a7f3d0 40%, #f0fdf4 100%); box-shadow: 0 6px 20px rgba(0,0,0,0.08); animation: float 3s ease-in-out infinite; }
        .eye { position:absolute; top:20%; width:10px; height:10px; background:#111827; border-radius:50%; animation: blink 5s infinite; }
        .eye.left { left:10%; }
        .eye.right { right:10%; }
        .smile { position:absolute; bottom:10%; left:50%; transform:translateX(-50%); width:22px; height:8px; border-bottom:3px solid #111827; border-radius:0 0 14px 14px; }
        @keyframes float { 0%,100%{ transform: translateY(0px);} 50%{ transform: translateY(-6px);} }
        @keyframes blink { 0%, 97%, 100% { transform: scaleY(1); } 98% { transform: scaleY(0.1);} }
      `}</style>

      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="rounded-3xl border bg-white/80 backdrop-blur shadow-sm p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white grid place-items-center">N</div>
                <div>
                  <div className="font-semibold leading-tight">Nubo</div>
                  <div className="text-xs text-slate-500">Asistente de compras</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-slate-500">
                <Mic className="w-4 h-4 opacity-40"/>
                <Volume2 className="w-4 h-4 opacity-40"/>
              </div>
            </div>

            <div className="space-y-4">
              <AvatarBubble>{steps[0].text}</AvatarBubble>
              {chatStep >= 1 && (<><UserBubble>Ver cámaras</UserBubble><AvatarBubble>{steps[1].text}</AvatarBubble></>)}
              {chatStep >= 2 && (<><UserBubble>Wi‑Fi</UserBubble><AvatarBubble>{steps[2].text}</AvatarBubble></>)}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {chatStep < steps.length - 1 && (
                <button onClick={proceed} className="rounded-xl bg-emerald-600 text-white px-4 py-2 hover:bg-emerald-700">Siguiente</button>
              )}
              <span className="text-xs text-slate-500">Demo guiada</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filtered.map((p) => (<ProductCard key={p.id} p={p} onAdd={addToCart} />))}
          </div>
        </div>

        <div className="lg:col-span-1 space-y-4">
          <MiniCart
            items={cart}
            onInc={(x)=>setCart(c=>c.map(i=>i.id===x?{...i,qty:i.qty+1}:i))}
            onDec={(x)=>setCart(c=>c.map(i=>i.id===x?{...i,qty:Math.max(1,i.qty-1)}:i))}
            onRemove={(x)=>setCart(c=>c.filter(i=>i.id!==x))}
            onCheckout={()=>setOpenCheckout(true)}
          />
          <div className="rounded-2xl border bg-white p-4 text-sm text-slate-600">
            <div className="font-semibold mb-1">¿Cómo se integraría?</div>
            <ul className="list-disc ml-5 space-y-1">
              <li>Catálogo y stock por API (Laravel).</li>
              <li>Checkout con link/QR (Mercado Pago).</li>
              <li>Reglas: prioriza stock y margen.</li>
            </ul>
          </div>
        </div>
      </div>

      <CheckoutModal open={openCheckout} onClose={()=>setOpenCheckout(false)} />
    </div>
  );
}

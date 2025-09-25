import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function BalakanCityLanding() {
  const SERVER_IP = "play.balakan.city:7777";
  const DISCORD_LINK = "https://discord.gg/yourserver";

  const [serverStatus, setServerStatus] = useState({ online: null, players: null });
  const [showRules, setShowRules] = useState(false);
  const [applyForm, setApplyForm] = useState({ name: "", age: "", discord: "", experience: "" });
  const [applyErrors, setApplyErrors] = useState({});
  const STAFF = [
    { name: "AdminOne", role: "Head Admin", avatar: null },
    { name: "ModTwo", role: "Moderator", avatar: null },
  ];

  useEffect(() => {
    const t = setTimeout(() => {
      setServerStatus({ online: true, players: 42 });
    }, 600);
    return () => clearTimeout(t);
  }, []);

  function validateApply() {
    const errs = {};
    if (!applyForm.name || applyForm.name.length < 2) errs.name = "Въведете валидно име";
    if (!applyForm.age || Number(applyForm.age) < 13) errs.age = "Трябва да сте поне на 13 години";
    if (!applyForm.discord || !applyForm.discord.includes("#") ) errs.discord = "discord#tag или линк";
    if (!applyForm.experience || applyForm.experience.length < 10) errs.experience = "Късо описание на опита (мин. 10 символа)";
    setApplyErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function submitApply(e) {
    e.preventDefault();
    if (!validateApply()) return;
    alert("Заявката е изпратена — ще се свържем в Discord: " + DISCORD_LINK);
    setApplyForm({ name: "", age: "", discord: "", experience: "" });
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-gray-100 font-sans">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-pink-500 rounded-xl flex items-center justify-center font-bold text-lg">BC</div>
          <div>
            <h1 className="font-extrabold text-xl">Balakan City RP</h1>
            <p className="text-xs text-gray-300">True Roleplay • Community-first • Custom systems</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-4 items-center">
          <a href="#features" className="hover:underline">За сървъра</a>
          <a href="#rules" onClick={(e)=>{e.preventDefault(); setShowRules(true);}} className="hover:underline">Правила</a>
          <a href="#staff" className="hover:underline">Екип</a>
          <a href="#apply" className="px-4 py-2 bg-indigo-600 rounded-md shadow hover:opacity-90">Кандидатствай</a>
        </nav>
        <div className="md:hidden">
          <a href={DISCORD_LINK} className="px-3 py-2 bg-indigo-600 rounded-md">Discord</a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 grid gap-12">
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x:0, opacity:1 }} transition={{ duration: 0.6 }}>
            <h2 className="text-4xl font-extrabold leading-tight">Balakan City RP — Обичай, живей, изпитай</h2>
            <p className="mt-4 text-gray-300">Добре дошли в Balakan City — сървър с акцент върху реализма, богата икономика и активна общност. Присъединете се към нас и намерете роля, която ви допада.</p>

            <div className="mt-6 flex gap-3">
              <a href={`${DISCORD_LINK.replace(/(^https?:\/\/)*/,'')}`} className="px-5 py-3 bg-indigo-600 rounded-md shadow font-medium">Присъедини се (Discord)</a>
              <a href={`steam://connect/${SERVER_IP}`} className="px-5 py-3 border border-gray-700 rounded-md">Direct connect</a>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-sm text-gray-300">
              <div className="bg-gray-800 p-3 rounded-md text-center">
                <div className="text-2xl font-bold">{serverStatus.online === null ? '…' : serverStatus.online ? serverStatus.players : 'Offline'}</div>
                <div className="mt-1">Играч(и)</div>
              </div>
              <div className="bg-gray-800 p-3 rounded-md text-center">
                <div className="text-2xl font-bold">Custom</div>
                <div className="mt-1">Модове/системи</div>
              </div>
              <div className="bg-gray-800 p-3 rounded-md text-center">
                <div className="text-2xl font-bold">24/7</div>
                <div className="mt-1">Достъпност</div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ x: 50, opacity: 0 }} animate={{ x:0, opacity:1 }} transition={{ duration: 0.6 }} className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl p-6 shadow-lg">
            <h3 className="font-bold text-lg">Какво ни отличава</h3>
            <ul className="mt-4 space-y-3 text-gray-300">
              <li>• Изградена икономика и пазари</li>
              <li>• Акцент върху реалистичния RP и наказателни механики</li>
              <li>• Активни събития и подкрепа от екипа</li>
            </ul>
            <div className="mt-6">
              <h4 className="text-sm text-gray-400">Бързи връзки</h4>
              <div className="mt-3 flex gap-2">
                <a href="#rules" onClick={(e)=>{e.preventDefault(); setShowRules(true);}} className="px-3 py-2 border rounded">Правила</a>
                <a href="#apply" className="px-3 py-2 border rounded">Кандидатствай</a>
                <a href={DISCORD_LINK} className="px-3 py-2 border rounded">Discord</a>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="features" className="bg-gray-900/50 rounded-2xl p-6">
          <h3 className="text-2xl font-bold">Системи & Функции</h3>
          <div className="mt-6 grid md:grid-cols-3 gap-4">
            <FeatureCard title="Икономика" desc="Пълен пазар с бизнеси, банкови услуги и лизинги." />
            <FeatureCard title="Ролеви системи" desc="Богати професии, криминални нишки и мисии." />
            <FeatureCard title="Събития" desc="Периодични общностни и story-driven събития." />
          </div>
        </section>

        <section id="staff" className="p-6 rounded-2xl bg-gradient-to-bl from-gray-900/40 to-gray-800/30">
          <h3 className="text-2xl font-bold">Екип</h3>
          <p className="text-gray-300 mt-2">Нашият екип поддържа сървъра, модерира и организира събития.</p>
          <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {STAFF.map((s, i) => (
              <div key={i} className="bg-gray-800 p-4 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gray-700 flex items-center justify-center font-semibold">{s.name[0]}</div>
                  <div>
                    <div className="font-bold">{s.name}</div>
                    <div className="text-sm text-gray-400">{s.role}</div>
                  </div>
                </div>
                <div className="mt-3 text-sm text-gray-300">Кратко описание на ролята или контакти.</div>
              </div>
            ))}
          </div>
        </section>

        <section id="apply" className="p-6 bg-gray-900/40 rounded-2xl">
          <h3 className="text-2xl font-bold">Кандидатстване за ролята</h3>
          <p className="text-gray-300 mt-2">Попълнете формата — одобренията ще стават през Discord.</p>

          <form onSubmit={submitApply} className="mt-6 grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm">Име/Character</label>
              <input value={applyForm.name} onChange={(e)=>setApplyForm({...applyForm, name: e.target.value})} className="w-full mt-1 p-3 bg-gray-800 rounded" />
              {applyErrors.name && <div className="text-rose-400 text-sm mt-1">{applyErrors.name}</div>}
            </div>
            <div>
              <label className="text-sm">Възраст</label>
              <input value={applyForm.age} onChange={(e)=>setApplyForm({...applyForm, age: e.target.value})} className="w-full mt-1 p-3 bg-gray-800 rounded" />
              {applyErrors.age && <div className="text-rose-400 text-sm mt-1">{applyErrors.age}</div>}
            </div>

            <div className="md:col-span-2">
              <label className="text-sm">Discord (tag или линк)</label>
              <input value={applyForm.discord} onChange={(e)=>setApplyForm({...applyForm, discord: e.target.value})} className="w-full mt-1 p-3 bg-gray-800 rounded" />
              {applyErrors.discord && <div className="text-rose-400 text-sm mt-1">{applyErrors.discord}</div>}
            </div>

            <div className="md:col-span-2">
              <label className="text-sm">Опит / Мотивация</label>
              <textarea value={applyForm.experience} onChange={(e)=>setApplyForm({...applyForm, experience: e.target.value})} className="w-full mt-1 p-3 bg-gray-800 rounded min-h-[120px]"></textarea>
              {applyErrors.experience && <div className="text-rose-400 text-sm mt-1">{applyErrors.experience}</div>}
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button type="submit" className="px-6 py-3 bg-indigo-600 rounded-md">Изпрати заявка</button>
            </div>
          </form>
        </section>

        <footer className="p-6 text-center text-sm text-gray-400">
          <div>© {new Date().getFullYear()} Balakan City RP — Всички права запазени</div>
          <div className="mt-2">IP: {SERVER_IP} • <a href={DISCORD_LINK} className="underline">Discord</a></div>
        </footer>
      </main>

      {showRules && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale:1, opacity:1 }} className="max-w-3xl w-full bg-gray-900 rounded-2xl p-6">
            <div className="flex items-start justify-between">
              <h4 className="text-xl font-bold">Правила на Balakan City RP</h4>
              <button onClick={()=>setShowRules(false)} className="text-gray-400">Затвори</button>
            </div>
            <div className="mt-4 space-y-3 text-gray-300 max-h-96 overflow-auto">
              <ol className="list-decimal list-inside space-y-2">
                <li>Чисто RP — избягвайте OOC/мета информация в ролева среда.</li>
                <li>Забранено: използване на експлойти, читове и манипулации.</li>
                <li>Спазвайте заповедите на администраторите — дискусии в Discord.</li>
                <li>Създавайте интересни, логични персонажи — неправдоподобни сюжети се санкционират.</li>
                <li>Нарушения водят до предупреждения, временни или постоянни бани.</li>
              </ol>
            </div>
            <div className="mt-6 flex justify-end">
              <button onClick={()=>setShowRules(false)} className="px-4 py-2 bg-indigo-600 rounded">Разбрах</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function FeatureCard({ title, desc }){
  return (
    <div className="bg-gray-800 p-5 rounded-lg">
      <div className="font-bold">{title}</div>
      <div className="text-sm text-gray-300 mt-2">{desc}</div>
    </div>
  );
}

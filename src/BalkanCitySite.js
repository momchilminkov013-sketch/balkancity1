import React from 'react';

export default function BalkanCitySite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white font-sans">
      {/* Хедър */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 to-amber-400 flex items-center justify-center text-slate-900 font-extrabold text-lg">BC</div>
          <div>
            <h1 className="text-2xl font-bold leading-none">Balkan City</h1>
            <p className="text-sm text-amber-300/80">RP сървър • България</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 items-center">
          <a href="#about" className="hover:text-amber-300">За сървъра</a>
          <a href="#features" className="hover:text-amber-300">Характеристики</a>
          <a href="#rules" className="hover:text-amber-300">Правила</a>
          <a href="#events" className="hover:text-amber-300">Събития</a>
          <a href="#join" className="bg-amber-400 text-slate-900 px-4 py-2 rounded-lg font-semibold shadow-md hover:brightness-95">Присъедини се</a>
        </nav>
      </header>
      {/* Hero секция */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Добре дошли в Balkan City</h2>
          <p className="text-lg text-slate-300 mb-6">Присъедини се към най-активния RP сървър в България. Създай своята история и преживей уникални приключения в град, пълен с живот.</p>
          <a href="#join" className="bg-amber-400 text-slate-900 px-6 py-3 rounded-lg font-semibold shadow-md hover:brightness-95">Присъедини се сега</a>
        </div>
        <div>
          <img src="https://i.ibb.co/5vJ6Q0v/city-bg.jpg" alt="Balkan City" className="rounded-2xl shadow-lg" />
        </div>
      </section>
      {/* Останалите секции */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold mb-6 text-amber-400">За сървъра</h3>
        <p className="text-slate-300">Balkan City е RP сървър, който предлага уникално преживяване с активна общност, разнообразни роли и динамична икономика. Независимо дали си нов в RP или опитен играч, тук ще намериш място за себе си.</p>
      </section>
      <section id="features" className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold mb-10 text-amber-400">Характеристики</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-slate-800 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform">
            <h4 className="text-xl font-semibold mb-2">Активна общност</h4>
            <p className="text-slate-300">Срещни други RP играчи и участвай в събития, които движат историята на града.</p>
          </div>
          <div className="bg-slate-800 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform">
            <h4 className="text-xl font-semibold mb-2">Уникални роли</h4>
            <p className="text-slate-300">Избери своята професия и изграждай историята на своя персонаж с пълна свобода.</p>
          </div>
          <div className="bg-slate-800 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform">
            <h4 className="text-xl font-semibold mb-2">Динамична икономика</h4>
            <p className="text-slate-300">Взаимодействай с града чрез бизнеси, покупки, мисии и събития.</p>
          </div>
        </div>
      </section>
      <section id="rules" className="max-w-7xl mx-auto px-6 py-16 bg-slate-800 rounded-2xl">
        <h3 className="text-3xl font-bold mb-6 text-amber-400">Правила</h3>
        <ul className="list-disc list-inside text-slate-300 space-y-2">
          <li>Уважавай другите играчи и тяхната роля.</li>
          <li>Не използвай багове или експлойти.</li>
          <li>Създавай интересни и реалистични RP ситуации.</li>
          <li>Следвай указанията на администраторите.</li>
        </ul>
      </section>
      <section id="events" className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold mb-10 text-amber-400">Събития</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-slate-800 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform">
            <h4 className="text-xl font-semibold mb-2">Градски фестивал</h4>
            <p className="text-slate-300">Всяка седмица се провеждат събития с награди и RP взаимодействия за всички играчи.</p>
          </div>
          <div className="bg-slate-800 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform">
            <h4 className="text-xl font-semibold mb-2">Мисии на полицията</h4>
            <p className="text-slate-300">Специални RP сценарии, в които играчите могат да се включат като служители или престъпници.</p>
          </div>
          <div className="bg-slate-800 rounded-2xl p-6 shadow-lg hover:scale-105 transition-transform">
            <h4 className="text-xl font-semibold mb-2">Състезания и турнири</h4>
            <p className="text-slate-300">Организирани игри и предизвикателства за активните играчи с награди и репутация.</p>
          </div>
        </div>
      </section>
      <section id="join" className="max-w-7xl mx-auto px-6 py-16 bg-amber-400 rounded-2xl text-slate-900 text-center">
        <h3 className="text-3xl font-bold mb-6">Присъедини се към Balkan City</h3>
        <p className="mb-6">Създай своя акаунт и започни RP приключението си още днес.</p>
        <a href="https://discord.gg/" className="bg-slate-900 text-amber-400 px-6 py-3 rounded-lg font-semibold shadow-md hover:brightness-110">Присъедини се чрез Discord</a>
      </section>
      <footer className="max-w-7xl mx-auto px-6 py-8 text-slate-400 text-sm text-center">
        © 2025 Balkan City RP. Всички права запазени.
      </footer>
    </div>
  );
}
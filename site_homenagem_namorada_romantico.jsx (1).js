import { useState, useEffect } from 'react';

export default function LoveWebsite() {
  const [authorized, setAuthorized] = useState(false);
  const [password, setPassword] = useState('');
  const [showLove, setShowLove] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowLove((prev) => !prev);
    }, 1200);

    if (!authorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white px-6">
        <div className="bg-white/10 backdrop-blur-lg/10 backdrop-blur-lg p-10 rounded-3xl text-center shadow-2xl max-w-md w-full border border-pink-500">
          <h1 className="text-4xl font-bold mb-4 text-pink-400">🔒 Área do Amor</h1>
          <p className="mb-6 text-gray-300">
            Digite o nome da pessoa mais especial da sua vida.
          </p>

          <input
            type="password"
            placeholder="Digite a senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 rounded-2xl text-black outline-none mb-4"
          />

          <button
            onClick={() => {
              if (password.toLowerCase() === 'rayssa') {
                setAuthorized(true);
              } else {
                alert('Senha incorreta ❤️');
              }
            }}
            className="bg-pink-500 hover:bg-pink-600 transition px-8 py-3 rounded-2xl font-bold w-full"
          >
            Entrar ❤️
          </button>
        </div>
      </div>
    );
  }

  return () => clearInterval(interval);
  }, []);
  const relationshipStart = new Date('2025-03-11');
  const today = new Date();
  const diffTime = Math.abs(today - relationshipStart);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  const photos = [
    '/mnt/data/IMG-20260416-WA0000.jpg',
    '/mnt/data/IMG-20260416-WA0001.jpg',
    '/mnt/data/IMG-20260416-WA0002.jpg',
    '/mnt/data/IMG-20260416-WA0003(1).jpg',
  ];

  return (
    <>
      <audio autoPlay loop>
        <source
          src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
          type="audio/mpeg"
        />
      </audio>

    <div className="min-h-screen bg-black text-white font-sans overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-pink-900/40 to-black"></div>

      {showLove && (
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50 animate-pulse">
          <h1 className="text-6xl md:text-8xl font-black text-pink-500 opacity-20 rotate-[-10deg]">
            EU TE AMO ❤️
          </h1>
        </div>
      )}
      <section className="h-screen flex flex-col items-center justify-center text-center px-6 bg-transparent relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          Para minha Rayssa ❤️ 🎶
        </h1>

        <p className="text-lg md:text-2xl max-w-2xl">
          Desde o dia em que nos conhecemos na Tupy Fonte Interativa, minha vida ficou muito mais feliz.
        </p>

        <div className="mt-8 bg-white/10 backdrop-blur-lg border border-pink-400 rounded-3xl px-8 py-5">
          <p className="text-xl font-semibold">Desde 11 de março estamos juntos há</p>
          <p className="text-4xl font-bold text-pink-500 mt-2">
            {diffDays} dias
          </p>
        </div>
      </section>

      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">
          Nossa História 🌊
        </h2>

        <p className="text-center text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          Entre praias, risadas e momentos simples, encontrei em você o meu lugar favorito.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-3xl shadow-lg bg-white"
            >
              <img
                src={photo}
                alt="Momento especial"
                className="w-full h-80 object-cover hover:scale-105 transition duration-500"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 bg-white text-center">
        <h2 className="text-4xl font-bold mb-8">Pra Você, Rayssa 💌</h2>

        <div className="max-w-3xl mx-auto bg-pink-500/10 backdrop-blur-lg border border-pink-400 rounded-3xl p-8 shadow-lg text-lg leading-8">
          Rayssa, desde aquele dia na Tupy Fonte Interativa eu percebi que você era diferente.
          <br />
          Você é minha luz nos dias difíceis e a razão dos meus melhores sorrisos.
          <br />
          Quero sempre te proteger, cuidar de você e ficar ao seu lado em todos os momentos.
          <br />
          Você me completa de um jeito que ninguém nunca conseguiu.
          <br />
          Desde 11 de março minha vida mudou completamente, porque foi quando começou a história mais linda da minha vida.
          <br />
          Eu te amo com toda minha alma ❤️
        </div>
      </section>

      <footer className="py-10 text-center text-sm text-gray-300">
        Diogo ❤️ Rayssa — Para sempre.
      </footer>
    </div>
  );
}

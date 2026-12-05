import {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {FAQ_ITEMS} from '../data/sinyalDesaData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  function toggleItem(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <section id="tanya-jawab" className="bg-white py-14 sm:py-20">
      <div className="max-w-[900px] mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <p className="text-sm font-semibold text-[#0B4F6C] mb-2">Tanya Jawab Sederhana</p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Hal yang Sering Ditanyakan Warga
          </h2>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
            Masih ragu apakah rumah Anda bisa dipasang? Baca jawaban singkat dan jujur berikut ini.
          </p>
        </div>

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            return (
              <div key={item.id} className="py-2">
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full min-h-[56px] py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-lg sm:text-xl font-bold text-slate-900">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-600 shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div id={panelId} className="pb-5 pr-6 text-base sm:text-lg text-slate-700 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

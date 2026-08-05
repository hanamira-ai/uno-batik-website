import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles, ShieldCheck } from 'lucide-react';

export const WhatsAppFloatingButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const quickQuestions = [
    'Halo UNO BATIK, mau konsultasi rekomendasi batik wanita untuk kondangan.',
    'Halo, mau tanya ketersediaan stok & ukuran untuk Batik Couple / Sarimbit.',
    'Halo, saya mau pesan Seragam Batik Keluarga / Acara Nikahan.',
    'Halo, bisakah saya custom ukuran lingkar dada?'
  ];

  const handleSendWA = (textToSend: string) => {
    const finalMessage = encodeURIComponent(textToSend || 'Halo UNO BATIK, saya ingin bertanya mengenai koleksi batik.');
    window.open(`https://wa.me/6281542010451?text=${finalMessage}`, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-auto">
      
      {/* Quick Chat Box Popup */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-[#E5DCD2] overflow-hidden animate-fade-in">
          
          {/* Header */}
          <div className="p-4 bg-[#1A1614] text-white flex items-center justify-between border-b border-[#2A2420]">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                {/* Genuine WhatsApp Green Avatar Circle */}
                <div className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center shadow-sm">
                  <MessageCircle className="w-5 h-5 fill-white text-white" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#25D366] border-2 border-[#1A1614] rounded-full animate-ping" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#25D366] border-2 border-[#1A1614] rounded-full" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-bold text-white flex items-center gap-1">
                  UNO BATIK Advisor <Sparkles className="w-3 h-3 text-[#C9A96E]" />
                </h4>
                <p className="text-[10px] text-[#25D366] font-medium">
                  Online • CS Siap Membantu
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-gray-400 hover:text-white transition-colors"
              aria-label="Tutup Chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-[#FBF6F1] space-y-3 text-xs max-h-80 overflow-y-auto">
            
            {/* Agent Welcome Message */}
            <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-[#E5DCD2] text-[#211D1B] space-y-1.5 shadow-sm">
              <p className="font-semibold text-[#1A1614]">
                Selamat datang di UNO BATIK! 👋
              </p>
              <p className="text-[#6E645E] leading-relaxed">
                Ada yang bisa kami bantu hari ini? Pilih pertanyaan cepat di bawah atau tulis pesan Anda secara langsung:
              </p>
            </div>

            {/* Quick Question Buttons */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[10px] uppercase font-bold text-[#8C827A] tracking-wider block">
                Pertanyaan Populer:
              </span>
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendWA(q)}
                  className="w-full text-left p-2.5 bg-white hover:bg-[#1A1614] hover:text-white text-[#211D1B] rounded-xl border border-[#E5DCD2] transition-colors text-[11px] font-medium leading-tight shadow-xs flex items-center justify-between group"
                >
                  <span className="line-clamp-2">{q}</span>
                  <Send className="w-3 h-3 text-[#C9A96E] group-hover:text-white shrink-0 ml-1" />
                </button>
              ))}
            </div>

          </div>

          {/* Custom Input */}
          <div className="p-3 bg-white border-t border-[#E5DCD2] flex gap-2">
            <input
              type="text"
              placeholder="Tulis pesan Anda ke WA UNO..."
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSendWA(customMsg);
                }
              }}
              className="flex-1 px-3 py-2 bg-[#FBF6F1] border border-[#E5DCD2] rounded-xl text-xs focus:outline-none focus:border-[#C9A96E]"
            />
            <button
              onClick={() => handleSendWA(customMsg)}
              className="p-2 bg-[#25D366] text-white rounded-xl hover:bg-[#20bd5a] transition-colors flex items-center justify-center shrink-0"
              title="Kirim Pesan via WA"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-[#1A1614] py-1.5 px-3 text-[10px] text-center text-[#E5DCD2] flex items-center justify-center gap-1">
            <ShieldCheck className="w-3 h-3 text-[#C9A96E]" /> Respons Langsung oleh Tim Boutique Fashion Advisor
          </div>

        </div>
      )}

      {/* Floating Action Button - Genuine WhatsApp Green (#25D366), White Icon, Circle Shape, Gentle Pulse */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative group p-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-105 flex items-center gap-2"
        aria-label="Chat WhatsApp UNO BATIK"
        title="Chat WhatsApp CS"
      >
        <div className="relative flex items-center justify-center">
          <MessageCircle className="w-7 h-7 fill-white text-white" />
        </div>
        <span className="hidden sm:inline font-bold text-xs pr-1">
          Chat WA CS
        </span>
        
        {/* Subtle Pulse Halo Animation */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-30 animate-pulse pointer-events-none" />
      </button>

    </div>
  );
};

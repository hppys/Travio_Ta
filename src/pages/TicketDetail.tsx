import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useOrder, type OrderItem } from "../context/OrderContext";
import { FLIGHT_BG, HOTEL_BG, Rental_BG } from "../constants/images";

export default function TicketDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders, user } = useOrder();
  const [ticket, setTicket] = useState<OrderItem | null>(null);

  useEffect(() => {
    const found = orders.find((o) => o.id === id);
    if (found) setTicket(found);
  }, [id, orders]);

  if (!ticket)
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 text-stone-500 font-bold">
        Memuat tiket...
      </div>
    );

  // Helper untuk background image header sesuai tipe
  const getBgImage = () => {
    switch (ticket.type) {
      case "HOTEL":
        return HOTEL_BG;
      case "RENTAL":
        return Rental_BG;
      default:
        return FLIGHT_BG;
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col relative">
      {/* --- 1. NAVIGATION BAR (FIXED TOP) --- */}
      <div className="fixed top-0 left-0 right-0 z-50 px-4 py-4 flex items-center justify-between">
        {/* Tombol Back dengan efek Glassmorphism agar kontras di bg apa saja */}
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 bg-white/80 backdrop-blur-md border border-white/50 rounded-full flex items-center justify-center text-stone-800 shadow-sm hover:bg-white transition active:scale-95 font-bold text-lg"
        >
          ←
        </button>

        {/* Judul Halaman Kecil */}
        <div className="text-xs font-bold text-stone-800 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-white/50 uppercase tracking-wider">
          E-Ticket
        </div>

        {/* Spacer kosong agar judul di tengah */}
        <div className="w-10"></div>
      </div>

      {/* --- 2. HEADER BACKGROUND --- */}
      <div className="absolute top-0 left-0 w-full h-80 bg-stone-900 rounded-b-[3rem] overflow-hidden z-0">
        <img
          src={getBgImage()}
          className="w-full h-full object-cover opacity-50"
          alt="Ticket Background"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-stone-100/90 translate-y-1"></div>
      </div>

      {/* --- 3. KONTEN TIKET --- */}
      <div className="relative z-10 flex-1 px-6 pt-24 pb-10 flex flex-col items-center">
        {/* KARTU TIKET UTAMA */}
        <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl shadow-stone-300/50 overflow-hidden relative animate-in slide-in-from-bottom-10 duration-700">
          {/* A. Header Tiket (Warna Beda Tiap Tipe) */}
          <div
            className={`p-6 text-white relative overflow-hidden ${
              ticket.type === "FLIGHT"
                ? "bg-orange-500"
                : ticket.type === "HOTEL"
                ? "bg-stone-700"
                : "bg-stone-800"
            }`}
          >
            {/* Dekorasi Lingkaran */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-black/10 to-transparent"></div>

            <div className="relative z-10 flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">
                    {ticket.type === "FLIGHT"
                      ? "✈️"
                      : ticket.type === "HOTEL"
                      ? "🏨"
                      : "🚗"}
                  </span>
                  <p className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-90">
                    BOARDING PASS
                  </p>
                </div>
                <h1 className="text-2xl font-black tracking-tight">
                  {ticket.type}
                </h1>
              </div>
              <div className="text-right">
                <span className="inline-block px-2 py-1 bg-white/20 backdrop-blur-sm rounded-md text-[10px] font-bold border border-white/20 uppercase tracking-wide">
                  {ticket.status === "success" ? "Confirmed" : "Paid"}
                </span>
              </div>
            </div>
          </div>

          {/* B. Detail Info */}
          <div className="p-6">
            <div className="mb-8 text-center">
              <h2 className="text-xl font-extrabold text-stone-900 leading-tight">
                {ticket.title}
              </h2>
              <p className="text-stone-500 text-sm font-medium mt-1.5 px-4 py-1 bg-stone-50 rounded-full inline-block border border-stone-100">
                {ticket.subtitle}
              </p>
            </div>

            {/* Grid Data */}
            <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-8">
              <div className="border-l-2 border-orange-100 pl-3">
                <label className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block mb-1">
                  Nama Tamu
                </label>
                <p className="text-sm font-bold text-stone-800 truncate">
                  {user.name}
                </p>
              </div>
              <div className="border-l-2 border-orange-100 pl-3">
                <label className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block mb-1">
                  Tanggal
                </label>
                <p className="text-sm font-bold text-stone-800">
                  {ticket.dateRange}
                </p>
              </div>
              <div className="border-l-2 border-orange-100 pl-3">
                <label className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block mb-1">
                  Durasi
                </label>
                <p className="text-sm font-bold text-stone-800">
                  {ticket.durationInfo || "-"}
                </p>
              </div>
              <div className="border-l-2 border-orange-100 pl-3">
                <label className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block mb-1">
                  Booking ID
                </label>
                <p className="text-sm font-mono font-bold text-stone-800">
                  {ticket.id}
                </p>
              </div>
            </div>

            {/* Garis Putus-putus (Efek Sobekan Kertas) */}
            <div className="relative flex items-center justify-between my-8">
              <div className="w-6 h-6 bg-stone-100 rounded-full -ml-9 shadow-inner"></div>
              <div className="flex-1 border-t-2 border-dashed border-stone-300 mx-2"></div>
              <div className="w-6 h-6 bg-stone-100 rounded-full -mr-9 shadow-inner"></div>
            </div>

            {/* C. QR Code Area */}
            <div className="text-center">
              <p className="text-[10px] text-stone-400 mb-3 uppercase tracking-widest font-bold">
                Scan kode ini saat check-in
              </p>
              <div className="bg-white p-3 rounded-2xl inline-block border-2 border-stone-100 shadow-sm">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${ticket.id}`}
                  alt="QR Code"
                  className="w-36 h-36 object-contain rounded-lg"
                />
              </div>
              <p className="mt-4 text-[10px] text-stone-300 font-mono tracking-widest">
                POWERED BY TRAVIO
              </p>
            </div>
          </div>
        </div>

        {/* 4. FOOTER ACTION BUTTONS */}
        <div className="w-full max-w-md mt-8 grid grid-cols-2 gap-4">
          <button className="py-3.5 rounded-2xl font-bold text-xs bg-white border border-stone-200 text-stone-600 hover:bg-stone-50 transition shadow-sm uppercase tracking-wide">
            Simpan Gambar
          </button>
          <button className="py-3.5 rounded-2xl font-bold text-xs bg-stone-900 text-white hover:bg-orange-600 transition shadow-lg uppercase tracking-wide">
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}

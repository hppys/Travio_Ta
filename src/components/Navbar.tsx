import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  // DAFTAR HALAMAN DIMANA NAVBAR HARUS DISEMBUNYIKAN
  // Kita sembunyikan navbar di halaman Tiket agar tidak menumpuk dengan tombol Back
  const hideNavbarRoutes = ["/tickets"];
  const isHideNavbar = hideNavbarRoutes.some((route) =>
    location.pathname.startsWith(route)
  );

  // Jika sedang di halaman tiket, jangan tampilkan Navbar sama sekali
  if (isHideNavbar) return null;

  return (
    <>
      {/* --- 1. DESKTOP NAVBAR --- */}
      <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-white/80 backdrop-blur-xl border-b border-stone-200/60 transition-all duration-300 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* LOGO */}
            <Link to="/" className="flex flex-col justify-center group">
              <h1 className="text-2xl font-extrabold text-stone-900 tracking-tighter leading-none group-hover:text-orange-600 transition-colors">
                TRAVIO
              </h1>
              <span className="text-[10px] font-bold text-stone-400 tracking-[0.3em] uppercase mt-0.5">
                EXPLORE
              </span>
            </Link>

            {/* MENU DESKTOP */}
            <div className="flex items-center gap-1 bg-stone-100/50 p-1 rounded-lg border border-stone-200/50">
              <NavLink to="/" active={isActive("/")} label="Penerbangan" />
              <NavLink
                to="/hotels"
                active={isActive("/hotels")}
                label="Hotel"
              />
              <NavLink
                to="/rentals"
                active={isActive("/rentals")}
                label="Rental Mobil"
              />
            </div>

            {/* PROFILE DESKTOP */}
            <div className="flex items-center gap-6">
              <Link
                to="/orders"
                className={`text-sm font-bold transition-colors ${
                  isActive("/orders")
                    ? "text-orange-600"
                    : "text-stone-500 hover:text-stone-900"
                }`}
              >
                Pesanan Saya
              </Link>
              <div className="w-px h-4 bg-stone-300"></div>
              <Link to="/profile" className="text-right group">
                <p className="text-sm font-bold text-stone-900 group-hover:text-orange-600 transition-colors">
                  Carlos Sirait
                </p>
                <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">
                  Gold Member
                </p>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* --- 2. MOBILE HEADER (Logo Kiri, Profile Kanan) --- */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-stone-200 px-5 py-3 flex items-center justify-between shadow-sm transition-all">
        {/* KIRI: Logo & Nama App */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 bg-linear-to-br from-orange-500 to-red-500 text-white rounded-xl flex items-center justify-center text-lg shadow-md shadow-orange-200">
            ✈️
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold text-stone-900 leading-none tracking-tight">
              TRAVIO
            </span>
            <span className="text-[8px] font-bold text-stone-400 tracking-[0.2em] uppercase">
              EXPLORE
            </span>
          </div>
        </Link>

        {/* KANAN: Foto Profile Kecil */}
        <Link
          to="/profile"
          className="relative block active:scale-95 transition-transform"
        >
          <div className="w-9 h-9 rounded-full border border-stone-200 p-0.5 bg-white shadow-sm">
            <img
              src="https://api.dicebear.com/9.x/avataaars/svg?seed=Carlos"
              alt="Profile"
              className="w-full h-full rounded-full object-cover bg-stone-100"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
        </Link>
      </div>

      {/* --- 3. MOBILE BOTTOM TAB BAR (Menu Bawah) --- */}
      <div className="md:hidden fixed bottom-0 left-0 z-50 w-full bg-white/95 backdrop-blur-xl border-t border-stone-200 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
        <div className="flex justify-around items-center h-16 px-2">
          <MobileTab to="/" active={isActive("/")} label="Flights" />
          <MobileTab to="/hotels" active={isActive("/hotels")} label="Hotels" />
          <MobileTab
            to="/rentals"
            active={isActive("/rentals")}
            label="Rentals"
          />
          <MobileTab to="/orders" active={isActive("/orders")} label="Orders" />
          <MobileTab
            to="/profile"
            active={isActive("/profile")}
            label="Profile"
          />
        </div>
      </div>
    </>
  );
}

// --- COMPONENTS ---

function NavLink({
  to,
  active,
  label,
}: {
  to: string;
  active: boolean;
  label: string;
}) {
  return (
    <Link
      to={to}
      className={`px-6 py-2 rounded-md text-sm font-bold transition-all duration-200 ${
        active
          ? "bg-white text-stone-900 shadow-sm"
          : "text-stone-500 hover:text-stone-700"
      }`}
    >
      {label}
    </Link>
  );
}

function MobileTab({
  to,
  active,
  label,
}: {
  to: string;
  active: boolean;
  label: string;
}) {
  return (
    <Link
      to={to}
      className={`flex items-center justify-center w-full h-full transition-all ${
        active ? "text-orange-600 bg-orange-50/50" : "text-stone-400"
      }`}
    >
      <span
        className={`text-[10px] font-bold tracking-widest uppercase ${
          active ? "scale-110" : ""
        }`}
      >
        {label}
      </span>
    </Link>
  );
}

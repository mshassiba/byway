import BywayLogo from '@/assets/logo.svg';
import { Search, ShoppingCart } from 'lucide-react'; // or replace with your own SVG
import { dashboard, login, register } from '@/routes';
import { Head, Link, usePage } from '@inertiajs/react';
import { type SharedData } from '@/types';

function RegisterButton() {
  return (
    <Link
      href={register()}
      className="group relative inline-flex h-12 items-center justify-center overflow-hidden px-4 font-medium text-neutral-200 transition active:scale-110 bg-[#334155]"
    >
      <span className="relative z-10">Register</span>

      {/* Hover sliding effect */}
      <div className="absolute inset-0 flex h-full w-full [transform:skew(-12deg)_translateX(-100%)] justify-center transition-transform duration-1000 group-hover:[transform:skew(-12deg)_translateX(100%)]">
        <div className="relative h-full w-6 bg-white/20"></div>
      </div>
    </Link>
  );
}

function LoginButton() {
  return (
    <Link
      href={login()}
      className="relative h-12 overflow-hidden border border-[#334155] bg-transparent px-6 text-[#334155] before:absolute before:bottom-0 before:left-0 before:block before:h-full before:w-full before:-translate-x-full before:bg-[#334155]/20 before:transition-transform hover:before:translate-x-0 transition flex items-center justify-center"
    >
      <span className="relative">Login</span>
    </Link>
  );
}

function ShoppingCartButton() {
    return (
        <button className="relative text-gray-600 hover:text-indigo-600">
            <ShoppingCart className="h-6 w-6" />
            {/* Optional: badge for item count */}
            <span className="absolute -top-1 -right-2 rounded-full bg-red-500 px-1.5 text-xs text-white">
                3
            </span>
        </button>
    );
}

function SearchInput() {
    return (
        <div className="relative w-full">
            {/* Search Icon */}
            <Search className="absolute top-2.5 left-3 z-20 h-5 w-5 text-gray-400" />

            {/* Search Input */}
            <input
                type="text"
                placeholder="Search Courses ..."
                className="w-full border rounded-md border-white/30 bg-white/20 py-2 pr-4 pl-10 text-gray-800 placeholder-gray-500 backdrop-blur-md focus:ring-2 focus:ring-gray-500 focus:outline-none"
            />
        </div>
    );
}

function Navbar({ className }: { className?: string }) {
    const { auth } = usePage<SharedData>().props;

    return (
        <header className={`w-full bg-white px-6 py-3 ${className || ''}`}>
            <div className="mx-auto flex max-w-7xl items-center justify-between space-x-4">
                {/* Left: Logo + Name */}
                <div className="flex items-center space-x-2">
                    <img src={BywayLogo} alt="Byway Logo" className="h-8 w-8" />
                    <div className="text-lg font-bold text-gray-700">Byway</div>
                </div>
                <div className="flex items-center">
                    <div className="text-sm font-medium text-gray-700">
                        Categories
                    </div>
                </div>

                {/* Center: Search Input */}
                <div className="flex flex-1 items-center space-x-4 me-24">
                    {/* Search Input */}
                    <div className="flex-1">
                        <SearchInput />
                    </div>

                    {/* Teach On Byway Link */}
                    <div className="text-sm font-medium text-gray-700">
                        Teach On Byway
                    </div>
                </div>

                {/* Right: Links + Buttons */}
                <div className="flex items-center space-x-4">
                    {auth.user ? (
                            <Link
                                href={dashboard()}
                                className="inline-block rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <ShoppingCartButton />
                                <LoginButton />
                                <RegisterButton />
                            </>
                        )}
                </div>
            </div>
        </header>
    );
}

export default Navbar;
export default function Navigator() {
    return (
        <main>
            <header className="relative flex z-20 mx-auto px-4 sm:px-8">
                <nav className="flex mt-2 fixed w-[90%] place-items-center justify-between rounded-full bg-white/90 px-5 py-3 shadow-gray-500 shadow-sm backdrop-blur">
                    <div className="flex items-center">
                        <img src="icon/simmas-logo.png" alt="logo" className="m-1 h-8 w-8 rounded-[10px]" />
                        <span className="font-bold text-[22px]">SIMMAS</span>
                    </div>
                    <div className="hidden md:block">
                        <a href="" className="text-[15px] m-2">Fitur</a>
                        <a href="" className="text-[15px] m-2">Panduan</a>
                    </div>
                    <div className="hidden md:block">
                        <a href="" className="text-[12px] m-2 font-semibold rounded-full border shadow-sm shadow-gray-300 border-[#235fe0bc] pt-2 pb-2 pl-4 pr-4 bg-white text-[#235fe0d1]">Masuk</a>
                        <a href="" className="text-[12px] m-2 font-semibold rounded-full pt-2 pb-2 pl-4 pr-4 bg-[#235fe0f3] text-white">Mulai Sekarang<span className="pl-5">→</span></a>
                    </div>
                    <a href="" className="text-[25px] font-bold block md:hidden">☰</a>

                </nav>
            </header>
        </main>
    )
}
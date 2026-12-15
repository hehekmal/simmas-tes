import Link from "next/link";

export default function Hero() {
    return (
        <main className="p-5 relative z-1 flex">
            <div>
                <h2 className="pt-20 text-sm font-semibold text-gray-500 tracking-[2]">SISTEM INFORMASI MAGANG MANAJEMEN SISWA</h2>
                <h1 className="font-extrabold text-6xl w-10 mt-4 mb-4">Magang lebih teratur.</h1>
                <p className="text-[20px] w-100 text-gray-500">Platform manajemen magang siswa SMK yang menghubungkan sekolah, guru pembimbing, dan dunia usaha dalam satu sistem terpadu.</p>
                <div className="text-sm mt-5">
                    <li className="flex pb-2 "><img src="icon/blue-check-rounded.png" className="h-3 w-3 mt-auto mr-2 mb-auto" alt="blue check" />Penempatan magang terpusat & transparan</li>
                    <li className="flex pb-2 "><img src="icon/blue-check-rounded.png" className="h-3 w-3 mt-auto mr-2 mb-auto" alt="blue check" />Monitoring kehadiran & jurnal real-time</li>
                    <li className="flex pb-2 "><img src="icon/blue-check-rounded.png" className="h-3 w-3 mt-auto mr-2 mb-auto" alt="blue check" />Koordinasi sekolah, guru, dan industri</li>
                </div>
                <div className="flex-row mt-10 mb-10">
                    <Link href="/login" className="font-semibold rounded-[10px] pt-3 pb-3 pl-7 pr-7 mr-10 bg-[#235fe0] text-white">Mulai Sekarang<span className="pl-5">→</span></Link>
                    <a href="" className="font-semibold rounded-[10px] border shadow-sm shadow-gray-300 border-gray-300 pt-3 pb-3 pl-7 pr-7 bg-white">Lihat Fitur</a>
                </div>
            </div>
            <div className="absolute rounded-2xl hidden lg:block top-50 right-1/10 h-fit bg-[#f4f7fa] shadow-sm shadow-[#00000055]">
                <div className="p-3 flex">
                    <div className="bg-[#f08f97] h-3 w-3 rounded-full m-1"></div>
                    <div className="bg-[#f4cb82] h-3 w-3 rounded-full m-1"></div>
                    <div className="bg-[#85ccad] h-3 w-3 rounded-full m-1"></div>
                    <div className="bg-[#dfdfdf] h-5 w-30 rounded-sm ml-3"></div>
                    <div className="bg-[#235fe0] pt-2 pb-1 pl-4 pr-4 rounded-2xl shadow-sm shadow-white ml-10 -mt-10">
                        <span className="flex font-bold text-white text-[15px]"><div className="bg-green-500 w-2 h-2 mt-auto mb-auto mr-1 rounded-full"></div>Live</span>
                        <span className="font-extrabold text-white ">324 Siswa</span>
                    </div>
                </div>
                <img src="dashboard-mockup.webp" alt="mockup" className="h-100 rounded-b-2xl" />
            </div>
        </main>
    )
}
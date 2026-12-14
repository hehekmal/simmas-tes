import AkurasiData from "@/components/home/Akurasi-Data";
import Fitur from "@/components/home/Fitur";
import Hero from "@/components/home/Hero";
import Navigator from "@/components/home/Navigator";



export default function Home() {
  return (
    <main className="bg-white">
      <Navigator />
      <div className="relative overflow-hidden h-screen">
        <div className="absolute h-7/5 right-0 hidden w-[46%] rotate-6 bg-[#235fe0] -mt-10 -mr-10 lg:block" />
        <div className="absolute h-100 w-100 -top-20 -right-10 rounded-full bg-[#2b80ff33] block" />
        <div className="absolute h-50 w-50 top-65 -right-10 rounded-full bg-[#2b7fff33] block" />
        <div className="absolute z-1 h-30 w-30 bottom-10 -left-10 rounded-full bg-[#2b7fff33] block" />
        <div><Hero /></div>
      </div>
      <Fitur />
      <AkurasiData/>
      <div className="h-1000 bg-amber-500 "></div>
      
    </main>
  );
}
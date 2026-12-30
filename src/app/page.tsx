import { Navbar } from "@/components/navigation/Navbar";
import { Galaxy } from "@/world/Galaxy";

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full bg-[radial-gradient(ellipse_at_top,_rgba(88,28,135,0.18),_rgba(5,5,10,1)_65%)]">
      <Galaxy />
      <Navbar />
      <main
        id="main-content"
        className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 pt-16 sm:px-6 lg:px-8"
      >
        <section className="py-16 text-center">
          <p className="text-xs font-medium tracking-[0.3em] text-fuchsia-300/80 uppercase sm:text-sm">
            Beauty Galaxy
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Dees&apos;s Saloon
          </h1>
        </section>
      </main>
    </div>
  );
}

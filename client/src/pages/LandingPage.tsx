import { ArrowRight, CheckCircle2, Layers3 } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "../components/Button";
import { brandName } from "../assets/brand";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <section className="relative min-h-[92vh] overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(37,99,235,0.34),rgba(15,159,127,0.26)),url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-slate-950/55" />
        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-4 py-5 lg:px-8">
          <div className="flex items-center gap-3 font-bold">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-white text-brand">P</div>
            {brandName}
          </div>
          <div className="flex gap-2">
            <Link to="/login">
              <Button variant="secondary">Log in</Button>
            </Link>
            <Link to="/signup">
              <Button>Get started</Button>
            </Link>
          </div>
        </header>
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-center px-4 pb-20 pt-24 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-md bg-white/12 px-3 py-2 text-sm backdrop-blur">
              <Layers3 size={16} />
              Roadmaps, boards, activity, and delivery metrics in one flow
            </div>
            <h1 className="text-5xl font-black tracking-normal md:text-7xl">{brandName}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100">
              A modern project management platform for planning product work, tracking execution, and keeping teams aligned from first idea to shipped release.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/signup">
                <Button className="min-w-44">
                  Start workspace <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary">View demo account</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-10 lg:grid-cols-3 lg:px-8">
        {["Kanban execution", "Portfolio visibility", "Activity timeline"].map((item) => (
          <div key={item} className="flex items-center gap-3 border-t border-white/15 py-5">
            <CheckCircle2 className="text-mint" />
            <span className="font-semibold">{item}</span>
          </div>
        ))}
      </section>
    </div>
  );
}


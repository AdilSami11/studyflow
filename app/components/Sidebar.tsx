"use client";
import Link from "next/link";
import {
  LayoutGrid,
  LibraryBig,
  RouteArrowRight,
  PlayingCardsFan,
  ChartPie,
} from "lucide-react";
const Sidebar = () => {
  return (
    <>
      <div className="w-60 min-h-screen bg-[#121216] text-white p-5">
        <h1 className="text-2xl font-bold mb-8">
          Study<span className="text-lime-400">Flow</span>
        </h1>

        {/* nav-links */}
        <nav className="flex flex-col gap-4 mt-40">
          <Link className="text-2xl flex items-center gap-2" href="/dashboard">
            dashboard <LayoutGrid size={21} color="#9AE600" />
          </Link>
          <Link className="text-2xl flex items-center gap-2" href="/subjects">
            subjects
            <LibraryBig size={21} color="#9AE600" />
          </Link>
          <Link className="text-2xl flex items-center gap-2" href="/planner">
            planner
            <RouteArrowRight size={21} color="#9AE600" />
          </Link>
          <Link className="text-2xl flex items-center gap-2" href="/flashcards">
            flashcards
            <PlayingCardsFan size={21} color="#9AE600" />
          </Link>
          <Link className="text-2xl flex items-center gap-2" href="/analytics">
            Analytics
            <ChartPie size={21} color="#9AE600" />
          </Link>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;

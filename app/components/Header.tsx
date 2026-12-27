import { Search, Bell } from "lucide-react";

const Header = () => {
  return (
    <>
      <div className="flex items-center justify-between border-b border-zinc-800 pb-5">
        <div>
          <h1 className="text-2xl font-semibold text-white ">Dashboard</h1>
          <p className="text-sm font-light text-zinc-400">
            Welcome back! Ready to study?
          </p>
        </div>
        {/*  */}
        <div className="flex items-center gap-5">
          <button className="flex items-center gap-2 rounded-lg bg-zinc-800 px-3 py-2 text-zinc-400">
            <Search size={18} />
            <span className="text-sm">Search...</span>
          </button>

          <button className="text-zinc-400 hover:text-[#9AE600] cursor-pointer">
            <Bell size={20} />
          </button>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-lime-400 font-semibold text-black">
            A
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;

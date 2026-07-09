import {
  Menu,
  Search,
  RefreshCw,
  Settings,
  // Grid2x2,
  CircleUserRound,
} from "lucide-react";

function Navbar({
  search,
  setSearch,
  sidebarOpen,
  setSidebarOpen,
  refreshNotes,
}) {
  return (
    <nav className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-gray-700 bg-[#202124] px-6">

      {/* Left */}
      <div className="flex items-center gap-4">
        <Menu
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="cursor-pointer text-gray-300 hover:text-white"
        />

        <img
          src="https://www.gstatic.com/images/branding/product/1x/keep_2020q4_48dp.png"
          alt="Google Keep"
          className="h-10 w-10"
        />

        <h1 className="text-2xl font-normal text-gray-200">
          Keep
        </h1>
      </div>

      {/* Search */}
      <div className="mx-8 hidden max-w-3xl flex-1 items-center rounded-lg bg-[#525355] px-4 py-3 md:flex">
        <Search size={20} className="text-gray-300" />

        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="ml-4 w-full bg-transparent text-white outline-none placeholder:text-gray-300"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-5">

        <RefreshCw
          onClick={refreshNotes}
          className="cursor-pointer text-gray-300 transition-transform duration-500 hover:rotate-180 hover:text-white"
        />

        <Settings className="cursor-pointer text-gray-300 hover:text-white" />

        {/* <Grid2x2 className="cursor-pointer text-gray-300 hover:text-white" /> */}

        <CircleUserRound
          size={34}
          className="cursor-pointer text-gray-300 hover:text-white"
        />

      </div>

    </nav>
  );
}

export default Navbar;
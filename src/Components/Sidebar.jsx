import {
  Lightbulb,
  Bell,
  Archive,
  Trash2,
} from "lucide-react";

function Sidebar({
  page,
  setPage,
  sidebarOpen,
}) {
  const menuItems = [
    {
      id: "notes",
      text: "Notes",
      icon: <Lightbulb size={20} />,
    },
    {
      id: "reminders",
      text: "Reminders",
      icon: <Bell size={20} />,
    },
    {
      id: "archive",
      text: "Archive",
      icon: <Archive size={20} />,
    },
    {
      id: "bin",
      text: "Bin",
      icon: <Trash2 size={20} />,
    },
  ];

  return (
    <aside
      className={`fixed md:relative z-40 h-[calc(100vh-64px)] w-72 bg-[#202124] border-r border-[#3c4043] pt-4 transition-all duration-300 ${
        sidebarOpen
          ? "translate-x-0"
          : "-translate-x-full md:-translate-x-72"
      }`}
    >
      {menuItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setPage(item.id)}
          className={`flex w-full items-center gap-5 px-8 py-4 rounded-r-full transition-all duration-200 text-left
          ${
            page === item.id
              ? "bg-[#41331c] text-[#fbbc04]"
              : "text-gray-300 hover:bg-[#3c4043]"
          }`}
        >
          {item.icon}
          <span className="text-sm font-medium">
            {item.text}
          </span>
        </button>
      ))}
    </aside>
  );
}

export default Sidebar;
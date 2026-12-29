const stats = [
  { title: "Total Subjects", value: "6" },
  { title: "Completed Tasks", value: "12" },
  { title: "Study Hours", value: "24h" },
  { title: "Current Streak", value: "5 days" },
];
const StatsSection = () => {
  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="rounded-xl border border-zinc-800 bg-[#19191F] p-4 hover:border-lime-400"
          >
            <p className="text-sm text-zinc-400">{stat.title}</p>

            <h2 className="mt-3 text-2xl font-semibold text-lime-400">
              {stat.value}
            </h2>
          </div>
        ))}
      </div>
    </>
  );
};

export default StatsSection;

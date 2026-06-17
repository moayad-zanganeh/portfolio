export default function Timeline({ active }: { active: number }) {
  const items = ["S", "P", "E", "C"];

  const progressHeight =
    active === 0
      ? "0%"
      : `${(active / (items.length - 1)) * 100}%`;

  return (
    <div className="hidden lg:flex absolute -left-7 top-0 h-full flex-col items-center">

      <div className="absolute w-1 h-full bg-[#e5e5e5]" />

      <div
        className="absolute top-0 w-1 bg-[#2a2a52] transition-all duration-500"
        style={{ height: progressHeight }}
      />

      <div className="h-full flex flex-col justify-between z-10 py-20">
        {items.map((label, i) => (
          <div
            key={i}
            className={`
              w-14 h-14 rounded-full flex items-center justify-center
              border transition-all duration-300
              ${
                active >= i
                  ? "bg-[#2a2a52] text-white border-[#2a2a52]"
                  : "bg-white text-black border-gray-300"
              }
            `}
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
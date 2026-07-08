function BigSmall({
  selected,
  setSelected,
  setOpen,
}) {
  const handleSelect = (value) => {
    setSelected(value);
    setOpen(true);
  };

  return (
    <section className="mt-8">

      <div className="grid grid-cols-2 gap-6">

        {/* BIG */}

        <button
          onClick={() => handleSelect("BIG")}
          className={`rounded-3xl py-8 text-3xl font-bold duration-300 border-2
          ${
            selected === "BIG"
              ? "bg-green-600 border-green-400 scale-105"
              : "bg-green-700 hover:bg-green-600 border-transparent"
          }`}
        >
          BIG
        </button>

        {/* SMALL */}

        <button
          onClick={() => handleSelect("SMALL")}
          className={`rounded-3xl py-8 text-3xl font-bold duration-300 border-2
          ${
            selected === "SMALL"
              ? "bg-red-600 border-red-400 scale-105"
              : "bg-red-700 hover:bg-red-600 border-transparent"
          }`}
        >
          SMALL
        </button>

      </div>

    </section>
  );
}

export default BigSmall;
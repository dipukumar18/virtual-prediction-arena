function BigSmall({
  selected,
  setSelected,
  setOpen,
  seconds,
}) {

  const isLocked = seconds <= 5;

  const handleSelect = (value) => {

    if (isLocked) return;

    setSelected(value);

    setOpen(true);

  };

  return (

    <section className="mt-8">

      {isLocked && (

        <div className="mb-4 bg-red-600 text-center py-3 rounded-xl font-bold animate-pulse">
          🔒 Betting Closed
        </div>

      )}

      <div className="grid grid-cols-2 gap-6">

        <button
          disabled={isLocked}
          onClick={() => handleSelect("BIG")}
          className={`rounded-3xl py-8 text-3xl font-bold border-2 duration-300
          ${
            isLocked
              ? "bg-slate-700 border-slate-600 cursor-not-allowed opacity-60"
              : selected === "BIG"
              ? "bg-green-600 border-green-400 scale-105"
              : "bg-green-700 hover:bg-green-600 border-transparent"
          }`}
        >
          BIG
        </button>

        <button
          disabled={isLocked}
          onClick={() => handleSelect("SMALL")}
          className={`rounded-3xl py-8 text-3xl font-bold border-2 duration-300
          ${
            isLocked
              ? "bg-slate-700 border-slate-600 cursor-not-allowed opacity-60"
              : selected === "SMALL"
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
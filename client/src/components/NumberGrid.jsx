function NumberGrid({
  selected,
  setSelected,
  setOpen,
}) {

  const numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

  const handleClick = (number) => {
    setSelected(number);
    setOpen(true);
  };

  return (
    <section className="mt-8">

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">

        <h2 className="text-2xl font-bold text-white mb-6">
          Select Number
        </h2>

        <div className="grid grid-cols-5 gap-4">

          {numbers.map((number) => (

            <button
              key={number}
              onClick={() => handleClick(number)}
              className={`aspect-square rounded-2xl text-2xl font-bold transition-all duration-300 border-2

              ${
                selected === number
                  ? "bg-violet-600 border-violet-400 scale-110"
                  : "bg-slate-800 border-slate-700 hover:bg-violet-500 hover:scale-105"
              }`}
            >
              {number}
            </button>

          ))}

        </div>

      </div>

    </section>
  );
}

export default NumberGrid;
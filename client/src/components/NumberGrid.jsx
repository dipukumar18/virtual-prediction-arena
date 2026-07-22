function NumberGrid({
  selected,
  setSelected,
  setOpen,
  seconds,
}) {

  const numbers = [0,1,2,3,4,5,6,7,8,9];

  const isLocked = seconds <= 5;

  const handleClick = (number) => {

    if (isLocked) return;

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
              disabled={isLocked}
              onClick={() => handleClick(number)}
              className={`aspect-square rounded-2xl text-2xl font-bold border-2 transition-all duration-300
              ${
                isLocked
                  ? "bg-slate-700 border-slate-600 cursor-not-allowed opacity-60"
                  : selected === number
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
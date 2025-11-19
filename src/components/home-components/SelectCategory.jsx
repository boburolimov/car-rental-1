const SelectCategory = () => {
  const text = [
    "All vehicles",
    "Sedan",
    "Cabriolet",
    "Pickup",
    "Suv",
    "Minivan",
  ];
  return (
    <section className="category ">
      <div className="mycon flex flex-col gap-2 sm:gap-4 md:gap-6 xl:gap-8">
        <h5 className="text-center text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-[700]">
          Select a vehicle group
        </h5>

        <div className="w-[100%] m-auto flex items-center justify-center gap-5">
          {Array.from({ length: 6 }).map((_, idx) => (
            <button
              key={idx}
              className={
                idx === 0
                  ? "bg-[#5937e0] p-3 rounded-3xl text-white w-[148px] hover:bg-[#4526b0] transition-colors duration-300"
                  : "bg-[#F9F9F9] p-3 rounded-3xl text-black w-[148px] hover:bg-gray-300 transition-colors duration-300"
              }
            >
              {text[idx]}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectCategory;

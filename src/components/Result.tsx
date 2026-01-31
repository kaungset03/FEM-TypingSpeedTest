const Result = () => {
  return (
    <section className="w-full max-w-8/10 mx-auto">
      <div className="size-fit mx-auto mt-8">
        <div className="result-badge">
          <img src="/images/icon-completed.svg" alt="completed" />
        </div>
      </div>
      <div className="size-8 mr-auto">
        <img src="/images/pattern-star-2.svg" alt="star-1" />
      </div>
      <div className="w-fit mx-auto flex flex-col justify-center items-center gap-2">
        <h2 className="text-3xl font-medium">Baseline Established!</h2>
        <p className="text-neutral-400">
          You've set the bar. Now the real challenge begins. Time to beat it.
        </p>
      </div>
      <ul className="w-fit mx-auto grid grid-cols-3 gap-6 mt-12">
        <li className="border border-neutral-500 rounded-lg flex flex-col gap-1 py-4 px-6">
          <span className="text-neutral-400">WPM</span>
          <span className="font-medium text-lg">45</span>
        </li>
        <li className="border border-neutral-500 rounded-lg flex flex-col gap-1 py-4 px-6">
          <span className="text-neutral-400">Accuracy</span>
          <span className="font-medium text-lg">96%</span>
        </li>
        <li className="border border-neutral-500 rounded-lg flex flex-col gap-1 py-4 px-6">
          <span className="text-neutral-400">Characters</span>
          <span className="font-medium text-lg">120/4</span>
        </li>
      </ul>
      <div className="size-12 ml-auto">
        <img src="/images/pattern-star-1.svg" alt="star-2" />
      </div>
      <button className="bg-neutral-0 w-fit mx-auto flex text-neutral-900 font-medium justify-center items-center gap-2 px-6 py-3 rounded-lg mt-12 hover:bg-neutral-300 cursor-pointer transition-colors ease-in-out duration-500">
        Beat This Score
      </button>
    </section>
  );
};
export default Result;

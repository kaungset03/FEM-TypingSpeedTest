const Information = () => {
  return (
    <section className="w-full max-w-8/10 mx-auto flex justify-between text-neutral-0 py-6 border-b border-neutral-500">
      <ul className="flex items-center gap-8">
        <li className="flex items-center gap-x-3">
          <h3 className="text-neutral-400 text-xl font-medium">WPM:</h3>
          <span className="text-xl font-bold">23</span>
        </li>
        <li className="flex items-center gap-x-3">
          <h3 className="text-neutral-400 text-xl font-medium">Accuracy:</h3>
          <span className="text-xl font-bold">100%</span>
        </li>
        <li className="flex items-center gap-x-3">
          <h3 className="text-neutral-400 text-xl font-medium">Time:</h3>
          <span className="text-xl font-bold">0:60</span>
        </li>
      </ul>
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-x-3">
          <h3 className="text-neutral-400">Difficulty:</h3>
          <ul className="flex items-center gap-x-2">
            <li className="border border-neutral-500 rounded-md px-2 py-1 text-sm">Easy</li>
            <li className="border border-neutral-500 rounded-md px-2 py-1 text-sm">Medium</li>
            <li className="border border-blue-400 text-blue-400 rounded-md px-2 py-1 text-sm">Hard</li>
          </ul>
        </div>
        <div className="flex items-center gap-x-3">
          <h3 className="text-neutral-400">Mode:</h3>
          <ul className="flex items-center gap-x-2">
            <li className="border border-blue-400 text-blue-400 rounded-md px-2 py-1 text-sm">Timed (60s)</li>
            <li className="border border-neutral-500 rounded-md px-2 py-1 text-sm">Passage</li>
          </ul>
        </div>
      </div>
    </section>
  );
};
export default Information;

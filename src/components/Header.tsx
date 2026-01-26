const Header = () => {
  // get personal best score
  return (
    <header className="w-full max-w-8/10 mx-auto flex justify-between py-8">
      <img src="/images/logo-large.svg" alt="Logo" />
      <div className="flex items-center gap-2">
        <img src="/images/icon-personal-best.svg" alt="Personal Best Score" />
        <h2 className="text-xl text-neutral-400">
          Personal Best: <span className="text-neutral-0">34 WPM</span>
        </h2>
      </div>
    </header>
  );
};
export default Header;

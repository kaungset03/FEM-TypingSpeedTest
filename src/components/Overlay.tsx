type OverlayProps = {
  show: boolean;
  handleClick: () => void;
};

const Overlay = ({ show, handleClick }: OverlayProps) => {
  return (
    <div
      className={`absolute backdrop-blur-xs inset-0 w-full h-full flex flex-col justify-center items-center gap-4 transition-all duration-500 ease-in-out ${
        show ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"
      }`}
      aria-hidden={!show}
    >
      <button
        className="bg-blue-600 rounded-lg px-4 py-2 font-medium text-lg cursor-pointer hover:bg-blue-400 transition-colors ease-in-out duration-500"
        onClick={handleClick}
      >
        Start Typing Test
      </button>
      <p className="font-medium text-lg">Or click the text and start typing</p>
    </div>
  );
};
export default Overlay;

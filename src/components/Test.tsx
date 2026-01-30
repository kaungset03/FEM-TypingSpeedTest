import { useRef, useState } from "react";
import data from "../../data.json";

const Test = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [input, setInput] = useState("");
  const examples = data;
  const test = examples.hard[3];
  const text = test.text;

  let charIndex = 0;

  const handleInputFocus = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // ignore special keys
    if (e.key.length !== 1 && e.key !== "Backspace") return;

    if (e.key === "Backspace") {
      const newInput = input.slice(0, -1);
      setInput(newInput);
      return;
    }

    const newInput = input + e.key;
    setInput(newInput);
  };

  const textColor = (index: number) => {
    if (index < input.length) {
      return text[index] === input[index]
        ? "text-green-500"
        : "text-red-500 underline";
    }
    return "text-neutral-500";
  };

  return (
    <section className="w-full h-full py-8" onClick={handleInputFocus}>
      <input
        id="text"
        type="text"
        ref={inputRef}
        className="absolute opacity-0 pointer-events-none"
        onKeyDown={handleKeyDown}
      />
      <div className="w-full max-w-8/10 mx-auto text-4xl font-normal leading-normal pb-12 border-b border-neutral-500">
        {text.split(" ").map((word, wIdx) => (
          <span key={wIdx} className="inline-flex whitespace-nowrap">
            {word.split("").map((char) => {
              const currentIndex = charIndex;
              charIndex++;

              return (
                <span
                  key={currentIndex}
                  className={`inline-block whitespace-pre ${textColor(currentIndex)}`}
                >
                  {char}
                </span>
              );
            })}

            {wIdx < text.split(" ").length - 1 &&
              (() => {
                const spaceIndex = charIndex;
                charIndex++;

                return (
                  <span
                    key={spaceIndex}
                    className={`inline-block whitespace-pre ${textColor(spaceIndex)}`}
                  >
                    {" "}
                  </span>
                );
              })()}
          </span>
        ))}
      </div>
      {/* <Overlay /> */}
      <button className="w-fit mx-auto mt-6 bg-neutral-500 text-neutral-200 flex justify-center gap-2 items-center px-3 py-2 rounded-lg">
        Restart Test
        <img src="/images/icon-restart.svg" alt="restart" className="size-3" />
      </button>
    </section>
  );
};
export default Test;

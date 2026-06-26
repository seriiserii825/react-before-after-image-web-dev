import { useRef, useState } from "react";

function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<number>(50);

  function handleMove(clientX: number) {
    const bounds = containerRef.current?.getBoundingClientRect();

    let x = clientX - (bounds?.left ?? 0);
    let percentage = (x / (bounds?.width ?? 1)) * 100;

    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;

    setPosition(percentage);
  }

  function startDrag() {
    function stopDrag() {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", stopDrag);
    }

    const onMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", () => stopDrag);
  }

  function startTouch() {
    function stopTouch() {
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchMove);
    }
    function onTouchMove(e: TouchEvent) {
      handleMove(e.touches[0].clientX);
    }
    window.addEventListener("touchmove", onTouchMove);
    window.addEventListener("touchend", () => stopTouch);
  }

  return (
    <div
      className="w-full min-h-screen flex justify-center items-center p-4 bg-black"
      ref={containerRef}
    >
      <h1>Hello, World!</h1>
    </div>
  );
}

export default App;

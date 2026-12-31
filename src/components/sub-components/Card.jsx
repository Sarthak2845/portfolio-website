/* Panel whose highlight follows the pointer. */
export default function Card({ className = "", children }) {
  const follow = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
  };

  return (
    <div className={`card ${className}`} onPointerMove={follow}>
      {children}
    </div>
  );
}

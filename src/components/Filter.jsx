export default function Filter({ currentFilter, dispatch }) {
  const filters = ["ALL", "COMPLETED", "INCOMPLETE"];

  return (
    <div>
      {filters.map(f => (
        <button
          key={f}
          onClick={() => dispatch({ type: "SET_FILTER", payload: f })}
          style={{ fontWeight: currentFilter === f ? "bold" : "normal" }}
        >
          {f}
        </button>
      ))}
    </div>
  );
}

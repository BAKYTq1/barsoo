function ClientsTicker({ clients }) {
  const track = [...clients, ...clients];
  return (
    <div className="overflow-hidden">
      <div className="ticker-track flex w-max gap-4">
        {track.map((client, index) => (
          <div key={`${client}-${index}`} className="flex h-20 w-44 items-center justify-center rounded-lg bg-white px-4 text-sm font-semibold text-brand-900 shadow-sm">
            {client}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ClientsTicker;

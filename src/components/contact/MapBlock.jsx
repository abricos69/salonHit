const MAP_QUERY = "Героїв Сталінграда 2Д Київ";
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&output=embed`;

export function MapBlock({ title = "Салон краси Хіт на карті" }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-gold-100 shadow-sm">
      <iframe
        title={title}
        src={MAP_SRC}
        className="h-[320px] w-full md:h-[380px]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

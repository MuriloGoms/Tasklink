export function Faq({ items = [] }) {
  return (
    <div>
      {items.map((item) => (
        <details key={item.q} className="group border-t border-tl-bd">
          <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-sm [&::-webkit-details-marker]:hidden">
            {item.q}

            <span className="text-tl-mu transition group-open:rotate-45">+</span>
          </summary>

          <p className="pb-4 text-sm leading-relaxed text-tl-mu">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

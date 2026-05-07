import { useEffect, useRef, useState } from "react";

function CounterItem({ value, suffix, label, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let current = 0;
    const step = Math.max(1, Math.floor(value / 40));
    const timer = setInterval(() => {
      current += step;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [start, value]);

  return (
    <div className="rounded-xl bg-white p-8 text-center shadow-sm">
      <p className="text-5xl font-extrabold text-brand-700">
        {count}
        {suffix}
      </p>
      <p className="mt-2 text-gray-600">{label}</p>
    </div>
  );
}

function AnimatedCounters({ items }) {
  const [start, setStart] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-brand-50 py-16">
      <div className="container-main grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <CounterItem key={item.label} value={item.value} suffix={item.suffix} label={item.label} start={start} />
        ))}
      </div>
    </section>
  );
}

export default AnimatedCounters;

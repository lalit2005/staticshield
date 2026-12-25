import { useEffect, useState } from 'react';

export default function RotatingText({ items }: { items: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((current) => (current + 1) % items.length),
      1800,
    );
    return () => clearInterval(timer);
  }, [items.length]);

  return <span>{items[index]}</span>;
}

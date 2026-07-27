import { useEffect, useRef, useState } from "react";

function AnimatedCurrency({ value = 0, className = "" }) {
  const [displayValue, setDisplayValue] = useState(Number(value) || 0);
  const frameRef = useRef();
  const previousValue = useRef(Number(value) || 0);

  useEffect(() => {
    const target = Number(value) || 0;
    const start = previousValue.current;
    const startedAt = performance.now();
    const duration = 450;
    cancelAnimationFrame(frameRef.current);
    const animate = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      setDisplayValue(start + (target - start) * (1 - (1 - progress) ** 3));
      if (progress < 1) frameRef.current = requestAnimationFrame(animate);
      else previousValue.current = target;
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, [value]);

  return <span className={className}>₹{Math.round(displayValue).toLocaleString("en-IN")}</span>;
}

export default AnimatedCurrency;

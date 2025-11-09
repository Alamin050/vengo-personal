export default function Badge({ text, variant = 'purple' }) {
  const variants = {
    purple: 'bg-primary-purple',
    cyan: 'bg-accent-cyan',
    pink: 'bg-primary-pink',
    green: 'bg-accent-green',
  };

  return (
    <span className={`inline-block px-3 py-1 ${variants[variant]} rounded-full text-white text-xs font-semibold`}>
      {text}
    </span>
  );
}
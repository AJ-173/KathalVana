export default function BrandLogo({ className = '' }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center bg-[#FFF9EA] p-[2%] ${className}`}>
      <img src="/images/kathalvana-logo.svg" alt="KathalVana jackfruit logo" className="h-full w-full" />
    </span>
  );
}

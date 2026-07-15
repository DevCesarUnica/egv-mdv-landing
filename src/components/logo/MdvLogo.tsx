interface MdvLogoProps {
  className?: string;
  imgClassName?: string;
}

export function MdvLogo({ className = "", imgClassName = "h-[72px] sm:h-[80px]" }: MdvLogoProps) {
  return (
    <div className={`inline-flex items-center ${className}`}>
      <img src="/images/logo-mdv.png" alt="MDV Soluções Financeiras" className={`w-auto object-contain ${imgClassName}`} />
    </div>
  );
}

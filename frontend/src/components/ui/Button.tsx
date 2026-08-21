// src/components/ui/Button.tsx
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline';
}

export default function Button({ variant = 'primary', className, ...props }: ButtonProps) {
  const baseStyles = "px-6 py-3 rounded-full font-black text-[10px] tracking-[0.2em] uppercase transition-all active:scale-95 w-full md:w-auto";
  const variants = {
    primary: "bg-[#C7B9E5] text-black hover:bg-[#B5A4D9]",
    outline: "border border-white/10 text-white hover:bg-white/5"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props} />
  );
}
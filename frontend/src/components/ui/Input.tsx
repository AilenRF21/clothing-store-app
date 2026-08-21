// src/components/ui/Input.tsx
export default function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input 
      className={`w-full bg-[#2A2727] border border-white/5 rounded-full py-4 px-6 text-[10px] font-medium outline-none focus:border-[#C7B9E5]/50 transition-all tracking-widest uppercase ${className}`}
      {...props}
    />
  );
}
import { cn } from '@/lib/utils';

interface PlaceholderProps {
    className?: string;
    text?: string;
}

export default function Placeholder({ className, text }: PlaceholderProps) {
    return (
        <div
            className={cn(
                'flex items-center justify-center bg-slate-200 text-slate-500',
                className
            )}
        >
            {text && <span className="text-sm font-medium">{text}</span>}
        </div>
    );
}

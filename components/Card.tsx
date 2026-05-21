

import React, { useState, useEffect, useRef, useCallback, ReactNode } from 'react';

export type CardVariant = 'default' | 'outline' | 'ghost' | 'interactive';

export interface CardHeaderAction {
  id: string;
  icon: React.ReactElement;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  label: string;
  disabled?: boolean;
}

export interface CardProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  headerActions?: CardHeaderAction[];
  footerContent?: ReactNode;
  isCollapsible?: boolean;
  defaultCollapsed?: boolean;
  isLoading?: boolean;
  errorState?: string | null;
  onRetry?: () => void;
  className?: string;
  variant?: CardVariant;
  padding?: 'sm' | 'md' | 'lg' | 'none';
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
  isMetric?: boolean;
}

const getVariantClasses = (variant: CardVariant): string => {
  switch (variant) {
    case 'outline': return 'bg-transparent border-2 border-gray-800 shadow-md';
    case 'ghost': return 'bg-transparent border-none shadow-none';
    case 'interactive': return 'bg-gray-900/50 backdrop-blur-xl border border-gray-800 rounded-3xl shadow-lg transition-all duration-500 hover:bg-gray-800/80 hover:border-cyan-500/50 hover:shadow-cyan-900/10 cursor-pointer active:scale-[0.99]';
    case 'default':
    default: return 'bg-gray-900/80 backdrop-blur-3xl border border-gray-800 rounded-[2.5rem] shadow-2xl';
  }
};

const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  children,
  className = '',
  variant = 'default',
  padding = 'md',
  headerActions,
  footerContent,
  isCollapsible = false,
  defaultCollapsed = false,
  isLoading = false,
  errorState = null,
  onRetry,
  onClick,
  isMetric = false,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(isCollapsible && defaultCollapsed);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState<number | string>('auto');

  const toggleCollapse = useCallback(() => {
    if (isCollapsible) setIsCollapsed(prev => !prev);
  }, [isCollapsible]);

  useEffect(() => {
    if (isCollapsible) {
      if (isCollapsed) setContentHeight(0);
      else setContentHeight(contentRef.current ? contentRef.current.scrollHeight : 'auto');
    }
  }, [isCollapsed, isCollapsible, children]);

  const paddingClasses = padding === 'sm' ? 'p-4' : padding === 'lg' ? 'p-10' : padding === 'none' ? 'p-0' : 'p-8';
  // FIX: Cast variant to CardVariant to resolve 'Argument of type string is not assignable' error on line 74.
  const containerClasses = `${getVariantClasses(variant as CardVariant)} ${className} overflow-hidden transition-all duration-500`;

  return (
    <div className={containerClasses} onClick={onClick}>
      <div className={`${paddingClasses} ${isMetric ? 'text-center' : ''}`}>
        {(title || subtitle || headerActions || isCollapsible) && (
            <div className={`flex items-start justify-between pb-4 ${isCollapsible ? 'cursor-pointer' : ''}`} onClick={isCollapsible ? toggleCollapse : undefined}>
                <div className="flex-1 pr-4">
                    {title && <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">{title}</h3>}
                    {subtitle && <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">{subtitle}</p>}
                </div>
                <div className="flex items-center gap-2">
                    {headerActions?.map(action => (
                        <button key={action.id} onClick={action.onClick} disabled={action.disabled} className="p-2 text-gray-400 hover:text-cyan-400 transition-colors">
                            {/* FIX: Cast icon to React.ReactElement<any> to resolve type error when adding className via cloneElement */}
                            {React.cloneElement(action.icon as React.ReactElement<any>, { className: 'h-4 w-4' })}
                        </button>
                    ))}
                </div>
            </div>
        )}
        
        <div ref={contentRef} style={{ height: isCollapsible ? contentHeight : 'auto' }} className="transition-[height] duration-500 ease-in-out overflow-hidden">
            {isLoading ? <div className="py-20 flex justify-center"><div className="w-10 h-10 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></div></div> : children}
        </div>
        
        {footerContent && <div className="mt-6 pt-4 border-t border-gray-800">{footerContent}</div>}
      </div>
    </div>
  );
};

export default Card;

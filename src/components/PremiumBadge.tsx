import React from 'react';

type BadgeType = 'highEarning' | 'elite' | 'financialFreedom' | 'premium';

interface PremiumBadgeProps {
  type?: BadgeType;
  tooltip?: string;
}

const badgeConfig = {
  highEarning: {
    text: 'High-Earning',
    icon: '💰',
    className: 'bg-gradient-to-r from-blue-400 to-blue-600',
    defaultTooltip: 'Earnings potential: $200K+ annually'
  },
  elite: {
    text: 'Elite',
    icon: '💎',
    className: 'bg-gradient-to-r from-purple-500 to-indigo-600',
    defaultTooltip: 'Earnings potential: $500K+ annually'
  },
  financialFreedom: {
    text: 'Financial Freedom',
    icon: '🚀',
    className: 'bg-gradient-to-r from-yellow-400 to-orange-500',
    defaultTooltip: 'Earnings potential: $1M+ annually'
  },
  premium: {
    text: 'Premium',
    icon: '💼',
    className: 'bg-gradient-to-r from-green-400 to-teal-500',
    defaultTooltip: 'High-earning potential'
  }
};

export const PremiumBadge: React.FC<PremiumBadgeProps> = ({ 
  type = 'premium',
  tooltip 
}) => {
  const config = badgeConfig[type] || badgeConfig.premium;
  const displayTooltip = tooltip || config.defaultTooltip;

  return (
    <span 
      className={`ml-2 px-2 py-0.5 text-xs font-medium rounded-full text-white flex items-center ${config.className}`}
      title={displayTooltip}
    >
      <span className="mr-1">{config.icon}</span>
      {config.text}
    </span>
  );
};

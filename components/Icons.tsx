
import React from 'react';

type IconProps = { className?: string };

export const SendIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
  </svg>
);

export const UserIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
  </svg>
);

export const BotIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M4.5 3.75a3 3 0 00-3 3v10.5a3 3 0 003 3h15a3 3 0 003-3V6.75a3 3 0 00-3-3h-15zm4.125 3.375a.75.75 0 000 1.5h.375a.75.75 0 000-1.5h-.375zm3.375.75a.75.75 0 01.75-.75h.375a.75.75 0 010 1.5h-.375a.75.75 0 01-.75-.75zm-3.375 3.375a.75.75 0 000 1.5h9.75a.75.75 0 000-1.5h-9.75z" clipRule="evenodd" />
  </svg>
);

export const LeafIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.001 2.25c-5.378 0-9.75 4.372-9.75 9.75 0 4.316 2.825 7.973 6.655 9.243.687.23 1.348.42 2.02.573.538.12 1.085.184 1.64.184.828 0 1.623-.122 2.383-.355.733-.226 1.436-.52 2.099-.865.22-.115.433-.23.642-.35.504-.29,2.25-1.5,2.25-1.5.076-.05.152-.102.226-.154-3.172-1.538-5.25-4.788-5.25-8.401 0-5.378-4.372-9.75-9.75-9.75zM12.001 3.75c4.556 0 8.25 3.694 8.25 8.25 0 3.12-1.763 5.86-4.401 7.258-.29.158-.59.3-.896.42-.647.248-1.32.372-2.015.372-.49 0-.968-.05-1.428-.149-.588-.127-1.15-.31-1.68-.542-3.136-1.02-5.28-3.9-5.28-7.357 0-4.556 3.694-8.25 8.25-8.25z" />
    </svg>
);

export const CarIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M6.205 3.582A.75.75 0 0 1 6.75 3h6.5a.75.75 0 0 1 .545.282l.36 1.127a4.251 4.251 0 0 1 2.33 3.393V12.5a3.75 3.75 0 0 1-3.75 3.75h-8.5A3.75 3.75 0 0 1 1.25 12.5v-4.602c.088-.04.18-.076.277-.107.24-.078.484-.144.732-.198.618-.135 1.26-.21 1.92-.21h.07a3.75 3.75 0 0 0 1.945-5.028l.004-.007.002-.005.002-.003ZM8 8.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5A.75.75 0 0 1 8 8.25ZM5.5 12.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm9 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" clipRule="evenodd" />
  </svg>
);

export const BoltIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path d="M11.983 1.904a.75.75 0 0 0-1.292-.782L4.017 10.03a.75.75 0 0 0 .011 1.05l3.24 3.312a.75.75 0 0 0 1.073-.02l5.42-6.504a.75.75 0 0 0-.778-1.166l-2.734.91a.25.25 0 0 1-.3-.213V4.25a.75.75 0 0 0-.984-.736l-2.09.7a.25.25 0 0 1-.33-.284l1.248-4.322Z" />
    <path d="m10.421 12.15-2.033 2.186a.75.75 0 0 0 .012 1.05l3.24 3.312a.75.75 0 0 0 1.293-.782L8.017 9.97a.75.75 0 0 0-1.072.02L5.42 16.504a.75.75 0 0 0 .778 1.166l2.734-.91a.25.25 0 0 1 .3.213v2.75a.75.75 0 0 0 .984.736l2.09-.7a.25.25 0 0 1 .33.284l-1.248 4.322Z" />
  </svg>
);

export const UtensilsIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path d="M12.355 3.398a.75.75 0 0 1 .848-.225 10.92 10.92 0 0 1 2.323.512.75.75 0 0 1-.225 1.453 9.42 9.42 0 0 0-1.923-.443.75.75 0 0 1-.948-1.121v-.176Zm-1.558 1.625a.75.75 0 0 1 .857-.202 10.92 10.92 0 0 1 2.023.791.75.75 0 0 1-.362 1.425 9.42 9.42 0 0 0-1.693-.68.75.75 0 0 1-.825-1.334Z" />
    <path fillRule="evenodd" d="M13.25 2.5a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-1.5 0V3.25a.75.75 0 0 1 .75-.75ZM8.25 3.55a.75.75 0 0 0-1.06.04L3.75 7.53a.75.75 0 0 0 0 1.06L7.19 12.41a.75.75 0 0 0 1.06.04l3.44-3.88a.75.75 0 0 0 0-1.1L8.25 3.55ZM4.81 8.06l2.38-2.67 2.38 2.67-2.38 2.67-2.38-2.67Z" clipRule="evenodd" />
  </svg>
);

export const ShoppingBagIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M10 2a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 2ZM8.25 3.75a.75.75 0 0 1 .75-.75h2a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
    <path d="M4.5 6.75A.75.75 0 0 1 5.25 6h9.5a.75.75 0 0 1 .75.75v9.5a.75.75 0 0 1-.75.75h-9.5a.75.75 0 0 1-.75-.75v-9.5Z" />
  </svg>
);

export const LightbulbIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2.25a.75.75 0 01.75.75v.541a3.75 3.75 0 013.295 3.658 6.223 6.223 0 01-1.12 3.633l-.304.385a.75.75 0 00.52 1.285h2.554a.75.75 0 010 1.5H15a.75.75 0 01-.75-.75v-2.036a5.25 5.25 0 00-4.5-5.022V3a.75.75 0 01-.75-.75z" />
    <path fillRule="evenodd" d="M12 21a8.25 8.25 0 006.01-14.283.75.75 0 10-1.04-1.082A6.75 6.75 0 0112 19.5a6.75 6.75 0 01-6.75-6.75.75.75 0 00-1.5 0 8.25 8.25 0 008.25 8.25z" clipRule="evenodd" />
  </svg>
);

export const CogIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 5.85c-.09.55-.525.95-1.06 1.002L4.846 7.15c-.956.1-1.657.9-1.657 1.86v5.98c0 .96.701 1.76 1.657 1.86l3.144.298c.535.052.97.452 1.06.999l.178 2.033c.151.904.933 1.567 1.85 1.567h1.844c.917 0 1.699-.663 1.85-1.567l.178-2.034c.09-.549.525-.949 1.06-1.001l3.144-.298c.956-.1 1.657-.9 1.657-1.86v-5.98c0-.96-.701-1.76-1.657-1.86l-3.144-.298c-.535-.052-.97-.452-1.06-.999L13.15 3.817c-.151-.904-.933-1.567-1.85-1.567h-1.844zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" clipRule="evenodd" />
  </svg>
);

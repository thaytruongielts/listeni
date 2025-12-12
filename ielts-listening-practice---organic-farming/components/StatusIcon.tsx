import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

interface StatusIconProps {
  isCorrect?: boolean;
  visible: boolean;
}

const StatusIcon: React.FC<StatusIconProps> = ({ isCorrect, visible }) => {
  if (!visible) return null;

  return isCorrect ? (
    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 ml-2 animate-in fade-in zoom-in duration-300" />
  ) : (
    <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 ml-2 animate-in fade-in zoom-in duration-300" />
  );
};

export default StatusIcon;

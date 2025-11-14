import React from 'react';
import { Stage } from '../types';
import { Badge } from './ui/Badge';

interface StepperProps {
  currentStage: Stage;
}

const stages: { stage: Stage; label: string }[] = [
  { stage: 'idle', label: 'Idle' },
  { stage: 'diverge', label: 'Diverge' },
  { stage: 'critique', label: 'Critique' },
  { stage: 'converge', label: 'Converge' },
  { stage: 'gate', label: 'HITL Gate' },
  { stage: 'done', label: 'Done' },
];

export const Stepper: React.FC<StepperProps> = ({ currentStage }) => {
  const currentIndex = stages.findIndex(s => s.stage === currentStage);
  const progress = currentStage === 'done' ? 100 : (currentIndex / (stages.length - 1)) * 100;
  
  return (
    <div className="bg-white border-b py-4">
      <div className="container mx-auto px-4">
        {/* Progress Bar */}
        <div className="mb-4">
          <div className="w-full bg-secondary rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            />
          </div>
        </div>
        
        {/* Stage Badges */}
        <div className="flex flex-wrap gap-2 justify-center">
          {stages.map((s, index) => {
            const isCurrent = s.stage === currentStage;
            const isPast = index < currentIndex;
            
            let variant: 'default' | 'secondary' | 'success' = 'secondary';
            if (isCurrent) variant = 'default';
            if (isPast || currentStage === 'done') variant = 'success';
            
            return (
              <Badge key={s.stage} variant={variant}>
                {s.label}
              </Badge>
            );
          })}
        </div>
      </div>
    </div>
  );
};



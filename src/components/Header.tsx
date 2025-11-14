import React from 'react';
import { FileText } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-3">
          <FileText className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-2xl font-bold">RAiDesk</h1>
            <p className="text-sm text-muted-foreground">DACC Process - MVP Frontend</p>
          </div>
        </div>
      </div>
    </header>
  );
};



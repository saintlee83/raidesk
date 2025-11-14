import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { JournalItem } from '../types';
import { Download, Clock } from 'lucide-react';

interface JournalPanelProps {
  journal: JournalItem[];
  onExport: () => void;
}

export const JournalPanel: React.FC<JournalPanelProps> = ({ journal, onExport }) => {
  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString('ko-KR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">감사 추적 (Journal)</CardTitle>
          <Button onClick={onExport} variant="outline" size="sm" disabled={journal.length === 0}>
            <Download className="w-4 h-4 mr-2" />
            JSON 내보내기
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {journal.length === 0 ? (
          <div className="text-center text-muted-foreground py-8">
            아직 기록이 없습니다.
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {journal.map((item, index) => (
              <div key={index} className="border-l-2 border-primary pl-4 pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm">{item.title}</h4>
                    {item.detail && (
                      <p className="text-sm text-muted-foreground mt-1">{item.detail}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
                    <Clock className="w-3 h-3" />
                    {formatTime(item.ts)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};



'use client';

import { useMonitoring } from '@/contexts/MonitoringContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { AlertCircle, CheckCircle2, Minus, Plus } from 'lucide-react';

interface ThresholdInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  unit?: string;
}

function ThresholdInput({ label, value, onChange, min = 0, max = 1000, unit = '' }: ThresholdInputProps) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium">{label}</Label>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onChange(Math.max(min, value - 1))}
          className="h-9 w-9 p-0"
        >
          <Minus className="h-4 w-4" />
        </Button>
        <Input
          type="number"
          value={value}
          onChange={(e) => onChange(Math.min(max, Math.max(min, parseInt(e.target.value) || min)))}
          className="w-20 text-center"
          min={min}
          max={max}
        />
        <Button
          variant="outline"
          size="sm"
          onClick={() => onChange(Math.min(max, value + 1))}
          className="h-9 w-9 p-0"
        >
          <Plus className="h-4 w-4" />
        </Button>
        {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
      </div>
    </div>
  );
}

export function ThresholdManager() {
  const { thresholds, updateThresholds } = useMonitoring();
  const [localThresholds, setLocalThresholds] = useState(thresholds);

  const handleSave = () => {
    updateThresholds(localThresholds);
  };

  const handleReset = () => {
    setLocalThresholds(thresholds);
  };

  const hasChanges = JSON.stringify(localThresholds) !== JSON.stringify(thresholds);

  return (
    <Card className="border-border">
      <CardHeader className="border-b border-border pb-4">
        <CardTitle className="text-lg font-semibold">Threshold Configuration</CardTitle>
        <CardDescription>Set alert thresholds for monitoring activities</CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-6">
          {/* Login Thresholds */}
          <div className="space-y-4 border-b border-border pb-6">
            <h3 className="font-semibold text-foreground">Login & Authentication</h3>
            <ThresholdInput
              label="Failed Login Attempts (Threshold)"
              value={localThresholds.failedLoginAttempts}
              onChange={(value) =>
                setLocalThresholds({ ...localThresholds, failedLoginAttempts: value })
              }
              max={50}
              unit="attempts"
            />
            <ThresholdInput
              label="Failed Login Time Window"
              value={localThresholds.failedLoginTimeWindow}
              onChange={(value) =>
                setLocalThresholds({ ...localThresholds, failedLoginTimeWindow: value })
              }
              max={3600}
              unit="seconds"
            />
          </div>

          {/* API/Rate Limit Thresholds */}
          <div className="space-y-4 border-b border-border pb-6">
            <h3 className="font-semibold text-foreground">API & Rate Limits</h3>
            <ThresholdInput
              label="API Calls Per Minute"
              value={localThresholds.apiCallsPerMinute}
              onChange={(value) =>
                setLocalThresholds({ ...localThresholds, apiCallsPerMinute: value })
              }
              max={10000}
              unit="calls/min"
            />
            <ThresholdInput
              label="Failed API Calls Threshold"
              value={localThresholds.failedApiCalls}
              onChange={(value) => setLocalThresholds({ ...localThresholds, failedApiCalls: value })}
              max={100}
              unit="calls"
            />
          </div>

          {/* File Operation Thresholds */}
          <div className="space-y-4 border-b border-border pb-6">
            <h3 className="font-semibold text-foreground">File & Data Operations</h3>
            <ThresholdInput
              label="File Downloads Per Hour"
              value={localThresholds.fileDownloadsPerHour}
              onChange={(value) =>
                setLocalThresholds({ ...localThresholds, fileDownloadsPerHour: value })
              }
              max={1000}
              unit="downloads/hr"
            />
            <ThresholdInput
              label="Unusual Data Access"
              value={localThresholds.unusualDataAccess}
              onChange={(value) =>
                setLocalThresholds({ ...localThresholds, unusualDataAccess: value })
              }
              max={100}
              unit="events"
            />
          </div>

          {/* Unusual Patterns */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Anomaly Detection</h3>
            <ThresholdInput
              label="Unusual Location Access"
              value={localThresholds.unusualLocationAccess}
              onChange={(value) =>
                setLocalThresholds({ ...localThresholds, unusualLocationAccess: value })
              }
              max={100}
              unit="events"
            />
            <ThresholdInput
              label="Off-Hours Access Threshold"
              value={localThresholds.offHoursAccessCount}
              onChange={(value) =>
                setLocalThresholds({ ...localThresholds, offHoursAccessCount: value })
              }
              max={100}
              unit="events"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button onClick={handleSave} disabled={!hasChanges} className="gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Save Changes
            </Button>
            <Button variant="outline" onClick={handleReset} disabled={!hasChanges}>
              Reset
            </Button>
          </div>

          {hasChanges && (
            <div className="flex items-center gap-2 rounded-lg bg-warning/10 p-3 text-sm text-warning">
              <AlertCircle className="h-4 w-4" />
              You have unsaved changes
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

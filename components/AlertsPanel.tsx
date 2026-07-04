'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Activity as ActivityType, Person } from '@/types';
import { X, AlertTriangle, AlertCircle } from 'lucide-react';

interface AlertsPanelProps {
  person: Person;
  activities: ActivityType[];
}

export function AlertsPanel({ person, activities }: AlertsPanelProps) {
  // Filter activities with warnings and critical severity
  const alerts = activities.filter((a) => a.severity === 'warning' || a.severity === 'critical');
  const criticalCount = alerts.filter((a) => a.severity === 'critical').length;

  const getSeverityStyles = (severity: 'normal' | 'warning' | 'critical') => {
    const styles = {
      normal: {
        bg: 'bg-muted/20',
        border: 'border-l-4 border-primary',
        badge: 'bg-primary/20 text-primary',
        icon: 'text-primary',
      },
      warning: {
        bg: 'bg-warning/10',
        border: 'border-l-4 border-warning',
        badge: 'bg-warning/20 text-warning',
        icon: 'text-warning',
      },
      critical: {
        bg: 'bg-destructive/10',
        border: 'border-l-4 border-destructive',
        badge: 'bg-destructive/20 text-destructive',
        icon: 'text-destructive',
      },
    };
    return styles[severity];
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);

    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Alert Summary</h2>
        {criticalCount > 0 && (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-destructive/20 text-destructive">
            {criticalCount} critical
          </span>
        )}
      </div>

      {alerts.length === 0 ? (
        <Card className="p-8 text-center border-2 border-dashed border-border">
          <AlertCircle className="mx-auto mb-3 h-12 w-12 text-muted-foreground" />
          <p className="text-foreground">No alerts</p>
          <p className="mt-1 text-sm text-muted-foreground">System is operating normally</p>
        </Card>
      ) : (
        <div className="max-h-96 space-y-3 overflow-y-auto">
          {alerts.map((alert) => {
            const styles = getSeverityStyles(alert.severity);
            return (
              <Card key={alert.id} className={`p-4 ${styles.bg} ${styles.border} border-border`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-1 items-start gap-3">
                    <AlertTriangle className={`${styles.icon} mt-1 flex-shrink-0`} size={18} />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-foreground">
                          {alert.type.replace(/_/g, ' ').toUpperCase()}
                        </h3>
                        <span className={`${styles.badge} rounded px-2 py-1 text-xs font-semibold`}>
                          {alert.severity.toUpperCase()}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-foreground">{alert.details}</p>
                      <p className="mt-2 text-xs text-muted-foreground">{formatTime(alert.timestamp)}</p>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

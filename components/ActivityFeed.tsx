'use client';

import React from 'react';
import { Activity as ActivityType } from '@/types';
import { Card } from '@/components/ui/card';
import {
  LogIn,
  LogOut,
  AlertCircle,
  Download,
  Upload,
  Database,
  Edit,
  Trash2,
  Zap,
  MapPin,
  Clock,
} from 'lucide-react';

interface ActivityFeedProps {
  activities: ActivityType[];
  limit?: number;
}

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'login':
      return <LogIn size={16} className="text-primary" />;
    case 'failed_login':
      return <AlertCircle size={16} className="text-destructive" />;
    case 'api_call':
      return <Zap size={16} className="text-primary" />;
    case 'failed_api':
      return <AlertCircle size={16} className="text-warning" />;
    case 'file_upload':
      return <Upload size={16} className="text-primary" />;
    case 'file_download':
      return <Download size={16} className="text-primary" />;
    case 'data_access':
      return <Database size={16} className="text-primary" />;
    case 'unusual_location':
      return <MapPin size={16} className="text-destructive" />;
    case 'off_hours_access':
      return <Clock size={16} className="text-warning" />;
    default:
      return <Zap size={16} className="text-muted-foreground" />;
  }
};

const getActivityLabel = (type: string) => {
  return type.replace(/_/g, ' ').split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
};

const getSeverityBorder = (severity: 'normal' | 'warning' | 'critical') => {
  switch (severity) {
    case 'critical':
      return 'border-l-destructive hover:bg-destructive/5';
    case 'warning':
      return 'border-l-warning hover:bg-warning/5';
    default:
      return 'border-l-primary hover:bg-primary/5';
  }
};

export function ActivityFeed({ activities, limit = 20 }: ActivityFeedProps) {
  const displayActivities = activities.slice(0, limit);

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-foreground">Activity Timeline</h2>

      {displayActivities.length === 0 ? (
        <Card className="border-2 border-dashed border-border p-8 text-center">
          <p className="text-foreground">No activities recorded</p>
        </Card>
      ) : (
        <div className="space-y-2">
          {displayActivities.map((activity) => (
            <Card
              key={activity.id}
              className={`border-l-4 p-4 transition-colors ${getSeverityBorder(activity.severity)}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-1 items-start gap-3 min-w-0">
                  <div className="mt-1 flex-shrink-0">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-semibold text-foreground">
                        {getActivityLabel(activity.type)}
                      </h3>
                      <span className={`rounded px-2 py-0.5 text-xs font-medium ${
                        activity.severity === 'critical' ? 'bg-destructive/20 text-destructive' :
                        activity.severity === 'warning' ? 'bg-warning/20 text-warning' :
                        'bg-primary/20 text-primary'
                      }`}>
                        {activity.severity.toUpperCase()}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-foreground">{activity.details}</p>

                    <p className="mt-2 text-xs text-muted-foreground">{formatTime(activity.timestamp)}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

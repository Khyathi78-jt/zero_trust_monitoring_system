'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Person, Activity as ActivityType } from '@/types';
import { User as UserIcon, AlertTriangle, Activity, Clock } from 'lucide-react';

interface MetricsCardProps {
  person: Person;
  activities: ActivityType[];
}

export function MetricsCard({ person, activities }: MetricsCardProps) {
  // Calculate metrics
  const totalActivities = activities.length;
  const criticalActivities = activities.filter((a) => a.severity === 'critical').length;
  const warningActivities = activities.filter((a) => a.severity === 'warning').length;

  const lastActivity = activities.length > 0 ? activities[0] : null;
  const timeAgo = lastActivity ? Math.floor((Date.now() - lastActivity.timestamp) / 1000) : null;
  let timeAgoStr = 'No activity';
  if (timeAgo !== null) {
    if (timeAgo < 60) timeAgoStr = `${timeAgo}s ago`;
    else if (timeAgo < 3600) timeAgoStr = `${Math.floor(timeAgo / 60)}m ago`;
    else if (timeAgo < 86400) timeAgoStr = `${Math.floor(timeAgo / 3600)}h ago`;
    else timeAgoStr = `${Math.floor(timeAgo / 86400)}d ago`;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Activities</CardTitle>
          <Activity className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalActivities}</div>
          <p className="text-xs text-muted-foreground">Recorded in session</p>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Critical Events</CardTitle>
          <AlertTriangle className="h-4 w-4 text-destructive" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-destructive">{criticalActivities}</div>
          <p className="text-xs text-muted-foreground">Unusual patterns detected</p>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Warnings</CardTitle>
          <AlertTriangle className="h-4 w-4 text-warning" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-warning">{warningActivities}</div>
          <p className="text-xs text-muted-foreground">Threshold alerts</p>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Last Activity</CardTitle>
          <Clock className="h-4 w-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">{timeAgoStr}</div>
          <p className="text-xs text-muted-foreground">
            {lastActivity ? new Date(lastActivity.timestamp).toLocaleString() : 'N/A'}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

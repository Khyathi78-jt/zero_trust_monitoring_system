'use client';

import { useState } from 'react';
import { useMonitoring } from '@/contexts/MonitoringContext';
import { PersonSelector } from './PersonSelector';
import { ThresholdManager } from './ThresholdManager';
import { MetricsCard } from './MetricsCard';
import { AlertsPanel } from './AlertsPanel';
import { ActivityFeed } from './ActivityFeed';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/card';
import { Activity, Settings, AlertTriangle, TrendingUp } from 'lucide-react';

export function DashboardContent() {
  const { selectedPerson, persons, activities } = useMonitoring();
  const [activeTab, setActiveTab] = useState('overview');

  const personActivities = selectedPerson
    ? activities.filter((a) => a.personId === selectedPerson.id)
    : [];

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-foreground">Zero Trust Monitor</h1>
        <p className="text-muted-foreground">
          Real-time activity monitoring with threshold-based alerts
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-4 lg:grid-cols-5">
        {/* Sidebar */}
        <div className="space-y-6 md:col-span-1">
          <PersonSelector />
          <ThresholdManager />
        </div>

        {/* Main Content */}
        <div className="space-y-6 md:col-span-3 lg:col-span-4">
          {selectedPerson ? (
            <>
              {/* Selected Person Header */}
              <div className="rounded-lg border border-border bg-card p-4">
                <h2 className="text-xl font-semibold text-foreground">{selectedPerson.name}</h2>
                <p className="text-sm text-muted-foreground">ID: {selectedPerson.id}</p>
              </div>

              {/* Tabs */}
              <div className="w-full">
                <div className="flex gap-2 border-b border-border">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`px-4 py-2 text-sm font-medium transition-colors ${
                      activeTab === 'overview'
                        ? 'border-b-2 border-primary text-primary'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      Overview
                    </div>
                  </button>
                  <button
                    onClick={() => setActiveTab('alerts')}
                    className={`px-4 py-2 text-sm font-medium transition-colors ${
                      activeTab === 'alerts'
                        ? 'border-b-2 border-primary text-primary'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4" />
                      Alerts
                    </div>
                  </button>
                  <button
                    onClick={() => setActiveTab('activity')}
                    className={`px-4 py-2 text-sm font-medium transition-colors ${
                      activeTab === 'activity'
                        ? 'border-b-2 border-primary text-primary'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4" />
                      Activity Feed
                    </div>
                  </button>
                </div>

                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div className="space-y-6 pt-6">
                    <MetricsCard person={selectedPerson} activities={personActivities} />
                  </div>
                )}

                {/* Alerts Tab */}
                {activeTab === 'alerts' && (
                  <div className="pt-6">
                    <AlertsPanel person={selectedPerson} activities={personActivities} />
                  </div>
                )}

                {/* Activity Feed Tab */}
                {activeTab === 'activity' && (
                  <div className="pt-6">
                    <ActivityFeed activities={personActivities} />
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="rounded-lg border border-border bg-card p-8 text-center">
              <Activity className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="text-lg font-semibold text-foreground">No Person Selected</h3>
              <p className="mt-2 text-muted-foreground">
                Add or select a person from the sidebar to view their activity monitoring
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

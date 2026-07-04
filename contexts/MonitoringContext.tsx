'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Activity, Person, Threshold } from '@/types';
import { generateDemoPersons, generateDemoActivities } from '@/lib/demo-data';

interface MonitoringContextType {
  // State
  persons: Person[];
  selectedPerson: Person | null;
  activities: Activity[];
  thresholds: Threshold;

  // Actions
  addPerson: (name: string) => void;
  removePerson: (personId: string) => void;
  selectPerson: (personId: string) => void;
  addActivity: (activity: Omit<Activity, 'id'>) => void;
  updateThresholds: (thresholds: Threshold) => void;
}

const MonitoringContext = createContext<MonitoringContextType | undefined>(undefined);

// Default thresholds
const DEFAULT_THRESHOLDS: Threshold = {
  failedLoginAttempts: 5,
  failedLoginTimeWindow: 600,
  apiCallsPerMinute: 100,
  failedApiCalls: 10,
  fileDownloadsPerHour: 50,
  unusualDataAccess: 20,
  unusualLocationAccess: 3,
  offHoursAccessCount: 5,
};

export function MonitoringProvider({ children }: { children: React.ReactNode }) {
  const [persons, setPersons] = useState<Person[]>(() => generateDemoPersons(3));
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [activities, setActivities] = useState<Activity[]>(() => 
    generateDemoActivities(generateDemoPersons(3), 50)
  );
  const [thresholds, setThresholds] = useState<Threshold>(DEFAULT_THRESHOLDS);

  // Add person
  const addPerson = useCallback((name: string) => {
    const newPerson: Person = {
      id: `person_${Date.now()}`,
      name,
    };
    setPersons((prev) => [...prev, newPerson]);
    if (!selectedPerson) {
      setSelectedPerson(newPerson);
    }
  }, [selectedPerson]);

  // Remove person
  const removePerson = useCallback((personId: string) => {
    setPersons((prev) => prev.filter((p) => p.id !== personId));
    if (selectedPerson?.id === personId) {
      setSelectedPerson(null);
    }
    setActivities((prev) => prev.filter((a) => a.personId !== personId));
  }, [selectedPerson]);

  // Select person
  const selectPerson = useCallback((personId: string) => {
    const person = persons.find((p) => p.id === personId);
    setSelectedPerson(person || null);
  }, [persons]);

  // Add activity
  const addActivity = useCallback((activity: Omit<Activity, 'id'>) => {
    const newActivity: Activity = {
      ...activity,
      id: `activity_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    };
    setActivities((prev) => [newActivity, ...prev]);
  }, []);

  // Update thresholds
  const updateThresholds = useCallback((newThresholds: Threshold) => {
    setThresholds(newThresholds);
  }, []);

  // Initialize with first person selected
  useEffect(() => {
    if (persons.length > 0 && !selectedPerson) {
      setSelectedPerson(persons[0]);
    }
  }, []);

  const value: MonitoringContextType = {
    persons,
    selectedPerson,
    activities,
    thresholds,
    addPerson,
    removePerson,
    selectPerson,
    addActivity,
    updateThresholds,
  };

  return (
    <MonitoringContext.Provider value={value}>{children}</MonitoringContext.Provider>
  );
}

export function useMonitoring() {
  const context = useContext(MonitoringContext);
  if (context === undefined) {
    throw new Error('useMonitoring must be used within MonitoringProvider');
  }
  return context;
}

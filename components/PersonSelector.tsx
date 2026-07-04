'use client';

import { useMonitoring } from '@/contexts/MonitoringContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { User, UserPlus, Trash2 } from 'lucide-react';
import { useState } from 'react';

export function PersonSelector() {
  const { persons, selectedPerson, selectPerson, addPerson, removePerson } = useMonitoring();
  const [newPersonName, setNewPersonName] = useState('');

  const handleAddPerson = () => {
    if (newPersonName.trim()) {
      addPerson(newPersonName);
      setNewPersonName('');
    }
  };

  return (
    <Card className="border-border">
      <CardHeader className="border-b border-border pb-4">
        <CardTitle className="text-lg font-semibold">Monitored Persons</CardTitle>
        <CardDescription>Select a person to view their activity monitoring</CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-4">
          {/* Add New Person */}
          <div className="space-y-2">
            <div className="flex gap-2">
              <Input
                placeholder="Enter person name..."
                value={newPersonName}
                onChange={(e) => setNewPersonName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddPerson()}
                className="flex-1"
              />
              <Button onClick={handleAddPerson} size="sm" className="gap-2">
                <UserPlus className="h-4 w-4" />
                Add
              </Button>
            </div>
          </div>

          {/* Persons List */}
          <div className="space-y-2">
            {persons.length === 0 ? (
              <div className="rounded-lg border border-border bg-muted/30 p-4 text-center">
                <User className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">No persons added yet. Add one to get started.</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {persons.map((person) => (
                  <div
                    key={person.id}
                    className={`flex items-center justify-between rounded-lg border p-3 cursor-pointer transition-colors ${
                      selectedPerson?.id === person.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:bg-muted/30'
                    }`}
                    onClick={() => selectPerson(person.id)}
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
                        <User className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{person.name}</p>
                        <p className="text-xs text-muted-foreground">{person.id}</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        removePerson(person.id);
                      }}
                      className="h-8 w-8 p-0 text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

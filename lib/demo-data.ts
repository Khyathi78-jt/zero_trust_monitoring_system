import { Person, Activity, ActivityType } from '@/types';

const firstNames = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eva', 'Frank', 'Grace', 'Henry'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis'];

const activityTypes: ActivityType[] = [
  'login',
  'failed_login',
  'api_call',
  'failed_api',
  'file_upload',
  'file_download',
  'data_access',
  'unusual_location',
  'off_hours_access',
];

const locations = [
  'New York, USA',
  'San Francisco, USA',
  'London, UK',
  'Tokyo, Japan',
  'Sydney, Australia',
  'Toronto, Canada',
  'Berlin, Germany',
  'Singapore',
];

export function generateDemoPersons(count: number = 5): Person[] {
  const persons: Person[] = [];
  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    persons.push({
      id: `person_${i + 1}`,
      name: `${firstName} ${lastName}`,
    });
  }
  return persons;
}

export function generateDemoActivities(persons: Person[], count: number = 50): Activity[] {
  const activities: Activity[] = [];
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    const person = persons[Math.floor(Math.random() * persons.length)];
    const type = activityTypes[Math.floor(Math.random() * activityTypes.length)];
    const timestamp = now - Math.random() * 3600000; // Within last hour

    let severity: 'normal' | 'warning' | 'critical' = 'normal';
    let details = '';

    switch (type) {
      case 'login':
        details = `Logged in from ${locations[Math.floor(Math.random() * locations.length)]}`;
        break;
      case 'failed_login':
        severity = 'warning';
        details = 'Failed login attempt - incorrect password';
        break;
      case 'api_call':
        details = `API call to /api/users endpoint - 200 OK`;
        break;
      case 'failed_api':
        severity = 'warning';
        details = 'API call failed with 500 status - rate limited';
        break;
      case 'file_upload':
        details = `Uploaded file: report_${Math.floor(Math.random() * 1000)}.pdf`;
        break;
      case 'file_download':
        details = `Downloaded file: data_export_${Math.floor(Math.random() * 1000)}.csv`;
        break;
      case 'data_access':
        details = `Accessed user database - 2500 records`;
        break;
      case 'unusual_location':
        severity = 'critical';
        details = `Access from new location: ${locations[Math.floor(Math.random() * locations.length)]}`;
        break;
      case 'off_hours_access':
        severity = 'warning';
        details = 'Access detected outside business hours';
        break;
    }

    activities.push({
      id: `activity_${i + 1}`,
      personId: person.id,
      type,
      timestamp,
      severity,
      details,
    });
  }

  return activities.sort((a, b) => b.timestamp - a.timestamp);
}

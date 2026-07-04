// Activity and monitoring types for zero trust system

export type ActivityType = 
  | 'login_success' 
  | 'login_failed' 
  | 'logout' 
  | 'api_call' 
  | 'file_upload' 
  | 'file_download' 
  | 'data_access' 
  | 'data_modification' 
  | 'data_deletion'
  | 'custom_event';

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

export interface Activity {
  id: string;
  userId: string;
  userName: string;
  activityType: ActivityType;
  timestamp: number;
  details: {
    location?: string;
    ipAddress?: string;
    resource?: string;
    status?: string;
    duration?: number;
    metadata?: Record<string, unknown>;
  };
  riskScore: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  department?: string;
  role?: string;
  status: 'active' | 'suspended' | 'inactive';
  totalActivities: number;
  riskScore: number;
  lastActivity: number;
}

export interface Threshold {
  id: string;
  name: string;
  activityType: ActivityType;
  metric: 'count' | 'frequency' | 'duration' | 'custom';
  condition: 'exceeds' | 'below' | 'equals' | 'changes';
  value: number;
  timeWindow: number; // in seconds
  enabled: boolean;
  alertLevel: RiskLevel;
}

export interface Alert {
  id: string;
  userId: string;
  userName: string;
  thresholdId: string;
  thresholdName: string;
  message: string;
  timestamp: number;
  riskLevel: RiskLevel;
  activityType: ActivityType;
  read: boolean;
  metadata?: Record<string, unknown>;
}

export interface MonitoringStats {
  totalUsers: number;
  totalActivities: number;
  activeAlerts: number;
  criticalAlerts: number;
  avgRiskScore: number;
  activitiesLastHour: number;
  topRiskUsers: User[];
}

import { AffectedArea, Volunteer, ReliefCamp, Resource, HelpRequest, User } from './types';

export const MOCK_USER: User = {
  id: '1',
  name: 'Admin User',
  email: 'admin@resqhub.org',
  role: 'Admin',
  avatar: 'https://picsum.photos/seed/admin/200'
};

export const MOCK_AREAS: AffectedArea[] = [
  { id: '1', name: 'Coastal District A', location: 'Eastern Seaboard', severity: 'High', status: 'Active', impact: 'Flooding', lat: 34.05, lng: -118.24 },
  { id: '2', name: 'Mountain Ridge B', location: 'Northern Highlands', severity: 'Critical', status: 'Active', impact: 'Landslide', lat: 36.16, lng: -115.13 },
  { id: '3', name: 'Valley Sector C', location: 'Central Plains', severity: 'Medium', status: 'Pending', impact: 'Drought', lat: 40.71, lng: -74.00 },
  { id: '4', name: 'Urban Sector D', location: 'Metro Core', severity: 'Critical', status: 'Active', impact: 'Structural Fire', lat: 34.0522, lng: -118.2437 },
  { id: '5', name: 'Island Cluster E', location: 'Pacific Rim', severity: 'High', status: 'Active', impact: 'Tsunami Warning', lat: 21.3069, lng: -157.8583 },
  { id: '6', name: 'Forest Zone F', location: 'Western Woods', severity: 'Critical', status: 'Active', impact: 'Wildfire', lat: 38.5816, lng: -121.4944 },
  { id: '7', name: 'North Province G', location: 'Arctic Edge', severity: 'Low', status: 'Resolved', impact: 'Blizzard', lat: 61.2181, lng: -149.9003 },
];

export const MOCK_VOLUNTEERS: Volunteer[] = [
  { id: 'v1', name: 'John Doe', email: 'john.doe@resqhub.org', phone: '+1-555-0101', skills: ['First Aid', 'Logistics'], location: 'Zone 1', availability: 'Available' },
  { id: 'v2', name: 'Sarah Smith', email: 'sarah.smith@resqhub.org', phone: '+1-555-0102', skills: ['Medical', 'Driving'], location: 'Zone 2', availability: 'Assigned', assignedAreaId: '1' },
  { id: 'v3', name: 'Mike Ross', email: 'mike.ross@resqhub.org', phone: '+1-555-0103', skills: ['Engineering', 'Rescue'], location: 'Zone 1', availability: 'Available' },
];

export const MOCK_RESOURCES: Resource[] = [
  { id: 'r1', name: 'Drinking Water', category: 'Water', unit: 'Liters', available: 5000, required: 12000 },
  { id: 'r2', name: 'Emergency Rations', category: 'Food', unit: 'Packs', available: 800, required: 3000 },
  { id: 'r3', name: 'Antibiotics', category: 'Medicine', unit: 'Kits', available: 150, required: 500 },
];

export const MOCK_CAMPS: ReliefCamp[] = [
  { id: 'c1', name: 'Sunrise Shelter', location: 'Sector 4', capacity: 500, occupancy: 420, facilities: ['Kitchen', 'Medical Unit'], managerId: '1' },
  { id: 'c2', name: 'Safe Haven', location: 'North Ridge', capacity: 200, occupancy: 180, facilities: ['Sleeping Area', 'Child Care'], managerId: '1' },
];

// Fix: Added missing victimPhone property to MOCK_REQUESTS
export const MOCK_REQUESTS: HelpRequest[] = [
  { id: 'hr1', userId: 'u5', victimName: 'Alice Johnson', victimPhone: '+1-555-0105', description: 'Elderly person trapped in flooded house', urgency: 'Critical', status: 'Pending', location: 'Coastal District A', timestamp: '2023-10-27T10:00:00Z' },
  { id: 'hr2', userId: 'u9', victimName: 'Bob Thompson', victimPhone: '+1-555-0106', description: 'Need clean drinking water for 10 people', urgency: 'Medium', status: 'Active', location: 'Valley Sector C', timestamp: '2023-10-27T11:30:00Z' },
];
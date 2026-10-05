import React, { createContext, useContext, useEffect, useState } from 'react';

/* ================= TYPES ================= */

export interface Volunteer {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  location?: string;
  role: string;
  availability: 'Available' | 'Assigned';
  skills: string[];
}

export interface HelpRequest {
  id: number;
  victimName: string;
  victimPhone?: string;
  description: string;
  location: string;
  urgency: string;
  status: string;
  volunteerId?: number;
  completionNote?: string;
  timestamp: string;
  lat?: number;
  lng?: number;
}


export interface Area {
  id: number;
  name: string;
  location: string;
  severity: string;
  status: string;
  impact: string;
  lat: number;
  lng: number;
}

export interface Resource {
  id: number;
  name: string;
  category: string;
  available: number;
  required: number;
  unit: string;
}

interface DataContextType {
  volunteers: Volunteer[];
  requests: HelpRequest[];
  areas: Area[];
  resources: Resource[];

  assignTask: (requestId: number, volunteerId: number) => Promise<void>;
  respondToTask: (requestId: number, action: 'Accepted' | 'Declined', note?: string) => Promise<void>;
  claimRequest: (requestId: number, volunteerId: number) => Promise<void>;
  fetchSuggestedVolunteers: (requestId: number) => Promise<any>;
  updateRequestStatus: (requestId: number, status: string, note?: string) => Promise<void>;

  updateVolunteer: (id: number, data: Partial<Volunteer>) => Promise<void>;

  addResource: (r: Omit<Resource, 'id'>) => Promise<void>;
  updateResource: (id: number, d: Partial<Resource>) => Promise<void>;
  allocateResource: (id: number, qty: number) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

/* ================= PROVIDER ================= */

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [requests, setRequests] = useState<HelpRequest[]>([]);
  const [areas, setAreas] = useState<Area[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);

  const ADMIN_API = 'http://127.0.0.1:5000/api/admin';
  const VOL_API = 'http://127.0.0.1:5000/api/volunteer';

  const parseVolunteerSkills = (skills: any) => {
    if (Array.isArray(skills)) return skills;
    if (typeof skills === 'string') {
      try {
        const parsed = JSON.parse(skills);
        return Array.isArray(parsed) ? parsed : skills.split(',').map((item) => item.trim()).filter(Boolean);
      } catch {
        return skills.split(',').map((item) => item.trim()).filter(Boolean);
      }
    }
    return [];
  };

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
  const [v, r, res] = await Promise.all([
    fetch(`${ADMIN_API}/volunteers`).then(r => r.json()),
    fetch(`${ADMIN_API}/help-requests`).then(r => r.json()),
    fetch(`${ADMIN_API}/resources`).then(r => r.json())
  ]);

    setVolunteers(
    v.map((x: any) => ({
      id: x.id,
      name: x.name,
      email: x.email,
      phone: x.phone,
      location: x.location || 'Unknown',
      role: x.role,
      availability: x.is_online === 1 ? 'Available' : 'Assigned',
      skills: parseVolunteerSkills(x.skills)
    }))
  );
   // 🔥 IMPORTANT: lat/lng normalize
  setRequests(
    r.map((x: any) => ({
      ...x,
      lat: x.lat !== null ? Number(x.lat) : undefined,
      lng: x.lng !== null ? Number(x.lng) : undefined
    }))
  );

  setResources(res);
};

  /* ================= ADMIN ================= */

  const assignTask = async (requestId: number, volunteerId: number) => {
  console.log("ASSIGN CLICKED");
  console.log("requestId:", requestId);
  console.log("volunteerId:", volunteerId);

  await fetch(`${ADMIN_API}/assign`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ requestId, volunteerId })
  });

  await loadAll();
};

  const fetchSuggestedVolunteers = async (requestId: number) => {
    const response = await fetch(`${ADMIN_API}/help-requests/${requestId}/suggestions`);
    return response.json();
  };

  /* ================= VOLUNTEER ================= */

  const respondToTask = async (
  requestId: number,
  action: 'Accepted' | 'Declined',
  note?: string
) => {
  // ✅ OPTIMISTIC UI UPDATE
  setRequests(prev =>
    prev.map(r =>
      r.id === requestId
        ? { ...r, status: 'Active' }
        : r
    )
  );

  if (action === 'Accepted') {
    await fetch(`${VOL_API}/help-requests/${requestId}/accept`, {
      method: 'PUT'
    });
  }

  // background sync
  await loadAll();
};


  const claimRequest = async (requestId: number, volunteerId: number) => {
    await fetch(`${VOL_API}/help-requests/${requestId}/accept`, { method: 'PUT' });
    await loadAll();
  };

  const updateRequestStatus = async (
    requestId: number,
    status: string,
    note?: string
  ) => {
    if (status === 'Resolved' || status === 'Completed') {
      await fetch(`${VOL_API}/help-requests/${requestId}/complete`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ note })
      });
    }

    await loadAll();
  };
//affected areas//
 useEffect(() => {
  const derivedAreas = requests
    .filter(r => typeof r.lat === 'number' && typeof r.lng === 'number')
    .map(r => ({
      id: r.id,
      name: r.location,
      location: r.location,
      severity: r.urgency,
      status: r.status === 'Completed' ? 'Resolved' : 'Active',
      impact: 'Emergency Reported',
      lat: r.lat!,
      lng: r.lng!
    }));

  setAreas(derivedAreas);
}, [requests]);


  /* ================= UPDATE VOLUNTEER ================= */

  const updateVolunteer = async (id: number, data: Partial<Volunteer>) => {
    console.log("UPDATE API CALL ID:", id);
console.log("UPDATE PAYLOAD:", data);

    await fetch(`${VOL_API}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
  full_name: data.name,
  phone: data.phone,
  location: data.location,
  skills: data.skills
})

    });

    await loadAll();
  };

  /* ================= RESOURCES ================= */

  const addResource = async (r: Omit<Resource, 'id'>) => {
    await fetch(`${ADMIN_API}/resources`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(r)
    });
    await loadAll();
  };

  const updateResource = async (id: number, d: Partial<Resource>) => {
    await fetch(`${ADMIN_API}/resources/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(d)
    });
    await loadAll();
  };

  const allocateResource = async (id: number, qty: number) => {
    const current = resources.find(r => r.id === id);
    if (!current) return;

    await updateResource(id, { available: current.available - qty });
  };

  return (
    <DataContext.Provider
      value={{
        volunteers,
        requests,
        areas,
        resources,
        assignTask,
        fetchSuggestedVolunteers,
        respondToTask,
        claimRequest,
        updateRequestStatus,
        updateVolunteer,
        addResource,
        updateResource,
        allocateResource
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

/* ================= HOOK ================= */

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be inside DataProvider');
  return ctx;
};

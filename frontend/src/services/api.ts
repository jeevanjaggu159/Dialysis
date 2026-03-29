import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const dialectApi = axios.create({
  baseURL: API_URL,
});

dialectApi.interceptors.request.use((config) => {
  const storedNurse = localStorage.getItem('nurseInfo');
  if (storedNurse) {
    const { token } = JSON.parse(storedNurse);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export interface IPatient {
  _id: string;
  name: string;
  dryWeight: number;
  targetDurationMinutes: number;
}

export interface IVitals {
  preBpSystolic?: number;
  preBpDiastolic?: number;
  postBpSystolic?: number;
  postBpDiastolic?: number;
}

export type SessionStatus = 'not_started' | 'in_progress' | 'completed';

export interface ISession {
  _id: string;
  patientId: string;
  status: SessionStatus;
  startTime?: string;
  endTime?: string;
  machineId?: string;
  nurseId?: string;
  nurseName?: string;
  nurseNotes?: string;
  preWeight?: number;
  postWeight?: number;
  vitals: IVitals;
  anomalies: string[];
}

export interface ScheduleItem {
  patient: IPatient;
  session: ISession | null;
}

export const fetchSchedule = async (): Promise<ScheduleItem[]> => {
  const { data } = await dialectApi.get('/schedule');
  return data;
};

export const startSession = async (payload: Partial<ISession>): Promise<ISession> => {
  const { data } = await dialectApi.post('/sessions', payload);
  return data;
};

export const updateSession = async (id: string, payload: Partial<ISession>): Promise<ISession> => {
  const { data } = await dialectApi.put(`/sessions/${id}`, payload);
  return data;
};

export const createPatient = async (payload: Partial<IPatient>): Promise<IPatient> => {
  const { data } = await dialectApi.post('/patients', payload);
  return data;
};

export const fetchPatientSessions = async (patientId: string): Promise<ISession[]> => {
  const { data } = await dialectApi.get(`/sessions/patient/${patientId}`);
  return data;
};

export const fetchAllSessions = async (): Promise<ISession[]> => {
  const { data } = await dialectApi.get('/sessions/calendar');
  return data;
};

export const loginNurse = async (payload: any) => {
  const { data } = await dialectApi.post('/auth/login', payload);
  return data;
};

export const registerNurse = async (payload: any) => {
  const { data } = await dialectApi.post('/auth/register', payload);
  return data;
};

export const fetchNurses = async (): Promise<{_id: string, name: string}[]> => {
  const { data } = await dialectApi.get('/auth/nurses');
  return data;
};

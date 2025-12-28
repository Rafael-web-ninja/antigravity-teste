export interface Patient {
  id: string;
  name: string;
  species: string;
  breed: string;
  owner: string;
  ownerContact: string;
  ownerEmail: string;
  lastVisit: string;
  status: 'Activo' | 'Inactivo' | 'En Tratamiento';
  imageUrl: string;
}

export interface Appointment {
  id: string;
  time: string;
  patientName: string;
  patientType: string;
  reason: string;
  doctor: string;
  status: 'Confirmed' | 'Checked In' | 'Pending' | 'Cancelled';
  imageUrl: string;
}

export interface NavItem {
  label: string;
  icon: string;
  path: string;
}

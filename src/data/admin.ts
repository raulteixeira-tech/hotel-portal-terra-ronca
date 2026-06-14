/**
 * Dados MOCK do painel administrativo (placeholder).
 * Serão substituídos por dados reais do Supabase futuramente.
 */
import { rooms } from "@/data/rooms";

export const totalRooms = rooms.reduce((sum, r) => sum + r.units, 0); // 8

export const dashboardStats = {
  occupancyRate: 0.62, // 62%
  occupiedRooms: 5,
  availableRooms: totalRooms - 5,
  revenueToday: 2480,
  checkInsToday: 3,
  checkOutsToday: 2,
};

export interface AdminBooking {
  id: string;
  guest: string;
  room: string;
  checkIn: string;
  checkOut: string;
  status: "confirmada" | "pendente" | "check-in";
  total: number;
}

export const recentBookings: AdminBooking[] = [
  {
    id: "RES-1042",
    guest: "Ana Carolina M.",
    room: "Quarto Casal",
    checkIn: "2026-06-12",
    checkOut: "2026-06-14",
    status: "check-in",
    total: 880,
  },
  {
    id: "RES-1041",
    guest: "Rodrigo Telles",
    room: "Quarto Família",
    checkIn: "2026-06-12",
    checkOut: "2026-06-15",
    status: "confirmada",
    total: 1560,
  },
  {
    id: "RES-1040",
    guest: "Marcos Vinícius",
    room: "Quarto Triplo",
    checkIn: "2026-06-13",
    checkOut: "2026-06-14",
    status: "pendente",
    total: 540,
  },
  {
    id: "RES-1039",
    guest: "Fernanda Lopes",
    room: "Quarto Duplo",
    checkIn: "2026-06-14",
    checkOut: "2026-06-16",
    status: "confirmada",
    total: 760,
  },
  {
    id: "RES-1038",
    guest: "Juliana e Pedro",
    room: "Quarto Solteiro",
    checkIn: "2026-06-15",
    checkOut: "2026-06-17",
    status: "confirmada",
    total: 620,
  },
];

export interface RoomAvailability {
  name: string;
  total: number;
  occupied: number;
}

export const roomAvailability: RoomAvailability[] = [
  { name: "Quarto Casal", total: 2, occupied: 2 },
  { name: "Quarto Solteiro", total: 1, occupied: 0 },
  { name: "Quarto Duplo", total: 2, occupied: 1 },
  { name: "Quarto Triplo", total: 2, occupied: 1 },
  { name: "Quarto Família", total: 1, occupied: 1 },
];

export const todayMovements = {
  checkIns: [
    { guest: "Ana Carolina M.", room: "Quarto Casal", time: "14:00" },
    { guest: "Rodrigo Telles", room: "Quarto Família", time: "15:30" },
    { guest: "Lucas Pereira", room: "Quarto Duplo", time: "18:00" },
  ],
  checkOuts: [
    { guest: "Carla Mendes", room: "Quarto Triplo", time: "10:00" },
    { guest: "Bruno Alves", room: "Quarto Casal", time: "11:30" },
  ],
};

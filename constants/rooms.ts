export type Room = {
  id: string;
  name: string;
  location: string;
  capacity: number;
  isFree: boolean;
};

export const ROOMS: Room[] = [
  { id: '1', name: 'Sala 101', location: 'Prédio A', capacity: 4, isFree: true },
  { id: '2', name: 'Sala 102', location: 'Prédio A', capacity: 6, isFree: false },
  { id: '3', name: 'Laboratório 201', location: 'Prédio B', capacity: 12, isFree: true },
  { id: '4', name: 'Sala 202', location: 'Prédio B', capacity: 8, isFree: false },
];

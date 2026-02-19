// Simple localStorage-backed reservations store
const KEY = "reservations";

const read = () => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

const write = (list) => {
  localStorage.setItem(KEY, JSON.stringify(list));
};

export const getReservations = () => read();

export const saveReservation = (reservation) => {
  const list = read();
  const item = { ...reservation, id: reservation.id || Date.now().toString() };
  list.push(item);
  write(list);
  return item;
};

export const updateReservation = (id, patch) => {
  const list = read();
  const idx = list.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], ...patch };
  write(list);
  return list[idx];
};

export const reserveTable = (reservationId, tableId) => {
  return updateReservation(reservationId, { tableId });
};

export const clearTable = (tableId) => {
  const list = read();
  const idx = list.findIndex((r) => r.tableId === tableId);
  if (idx === -1) return null;
  list[idx].tableId = null;
  write(list);
  return list[idx];
};

export const findByDocumentAndDate = (documentID, date) => {
  const list = read();
  return list.find((r) => r.documentID === documentID && r.date === date) || null;
};

export default { getReservations, saveReservation, updateReservation, reserveTable, clearTable };

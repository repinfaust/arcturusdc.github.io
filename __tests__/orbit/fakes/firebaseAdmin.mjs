import { state } from './state.mjs';
const db = {
  collection: (name) => ({
    doc: id => ({ get: async () => ({ exists: state.memberships?.includes(id) || false, data: () => ({ status:'active' }) }) }),
    where: () => ({ get: async () => ({ docs: [{ ref: { name } }] }) }),
  }),
  batch: () => ({ delete: (ref) => state.deleted.push(ref.name), commit: async () => {} }),
};
export function getFirebaseAdmin() {
  return { db, auth: state.auth || null, app: null, FieldValue: {} };
}

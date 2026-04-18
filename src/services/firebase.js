// Mock Firebase Configuration
// This is a mock Firebase setup for development purposes

// Mock auth object
export const auth = {
  currentUser: null,
  signOut: async () => {
    auth.currentUser = null;
  }
};

// Mock Firestore database object
export const db = {
  collection: (name) => ({
    doc: (id) => ({
      set: async (data) => Promise.resolve(),
      delete: async () => Promise.resolve(),
      get: async () => ({ exists: false, data: () => ({}) })
    }),
    getDocs: async () => ({ docs: [] }),
    query: (collectionRef, ...constraints) => Promise.resolve([])
  })
};

// ✅ FIX HERE
const firebaseMock = { auth, db };

export default firebaseMock;
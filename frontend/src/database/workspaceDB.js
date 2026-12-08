import { openDB } from 'idb';

const DB_NAME = 'restate-db';
const STORE_NAME = 'workspaces';

const dbPromise = openDB(DB_NAME, 1, {
    upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, {
                keyPath: 'id'
            });
        }
    }
});

// Save workspace locally
export async function saveWorkspaceLocally(workspace) {
    const db = await dbPromise;

    await db.put(STORE_NAME, {
        ...workspace,
        localUpdatedAt: new Date().toISOString()
    });
}

// Get all locally saved workspaces
export async function getLocalWorkspaces() {
    const db = await dbPromise;

    return db.getAll(STORE_NAME);
}
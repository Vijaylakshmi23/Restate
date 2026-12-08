
const API_BASE_URL = 'http://localhost:8080/api';

// Create workspace on backend
export async function createWorkspaceOnServer(name) {

    const response = await fetch(`${API_BASE_URL}/workspaces`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name })
    });

    if (!response.ok) {
        throw new Error('Failed to create workspace on server');
    }

    return await response.json();
}

// Save workspace state on backend
export async function saveWorkspaceStateOnServer(
    workspaceId,
    stateData
) {

    const response = await fetch(
        `${API_BASE_URL}/workspaces/${workspaceId}/state`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                stateData: JSON.stringify(stateData)
            })
        }
    );

    if (!response.ok) {
        throw new Error('Failed to synchronize workspace state');
    }

    return await response.json();
}

// Retrieve workspace state from backend
export async function getWorkspaceStateFromServer(workspaceId) {

    const response = await fetch(
        `${API_BASE_URL}/workspaces/${workspaceId}/state`
    );

    if (!response.ok) {
        throw new Error('Failed to retrieve workspace state');
    }

    return await response.json();
}


export async function getWorkspacesFromServer() {
  const response = await fetch(`${API_BASE_URL}/workspaces`);

  if (!response.ok) {
    throw new Error('Failed to fetch workspaces from server');
  }

  return await response.json();
}



import { useState, useEffect } from 'react';

import {
  saveWorkspaceLocally,
  getLocalWorkspaces
} from '../database/workspaceDB';

import {
  saveWorkspaceStateOnServer,
  getWorkspaceStateFromServer
} from '../api/workspaceAPI';

function WorkspaceEditor({ workspace, onBack }) {

  const [content, setContent] = useState('');
  const [activeTab, setActiveTab] = useState('editor');
  const [workflowStep, setWorkflowStep] = useState(1);
  const [saveStatus, setSaveStatus] = useState('Loading...');
  const [ready, setReady] = useState(false);

  // Load local state first, then attempt cloud recovery
  useEffect(() => {

    let cancelled = false;

    async function loadState() {

      let localState = null;

      try {
        const workspaces = await getLocalWorkspaces();

        const savedWorkspace = workspaces.find(
          item => item.id === workspace.id
        );

        if (savedWorkspace?.stateData) {
          localState = savedWorkspace.stateData;

          if (!cancelled) {
            setContent(localState.content || '');
            setActiveTab(localState.activeTab || 'editor');
            setWorkflowStep(localState.workflowStep || 1);
          }
        }

      } catch (error) {
        console.error('Local recovery failed:', error);
      }

      // Attempt recovery from Spring Boot
      try {

        const serverResponse =
          await getWorkspaceStateFromServer(workspace.id);

        const cloudState =
          typeof serverResponse.stateData === 'string'
            ? JSON.parse(serverResponse.stateData)
            : serverResponse.stateData;

        if (cloudState && !cancelled) {

          setContent(cloudState.content || '');
          setActiveTab(cloudState.activeTab || 'editor');
          setWorkflowStep(cloudState.workflowStep || 1);

          // Update local storage with recovered cloud data
          await saveWorkspaceLocally({
            ...workspace,
            stateData: cloudState
          });

          setSaveStatus('Recovered from cloud');
        }

      } catch (error) {
        console.error('Cloud recovery unavailable:', error);

        if (!cancelled) {
          setSaveStatus(
            localState ? 'Recovered locally' : 'New workspace'
          );
        }
      }

      if (!cancelled) {
        setReady(true);
      }
    }

    loadState();

    return () => {
      cancelled = true;
    };

  }, [workspace.id]);

  
  // Automatically save locally and retry cloud synchronization
  useEffect(() => {

    if (!ready) return;

    let cancelled = false;
    let retryTimer = null;

    const stateData = {
      content,
      activeTab,
      workflowStep
    };

    async function saveAndSync() {

      // Always save locally first
      try {
        await saveWorkspaceLocally({
          ...workspace,
          stateData
        });

        if (cancelled) return;

        setSaveStatus('Saved locally');

      } catch (error) {
        console.error('Local save failed:', error);
        if (!cancelled) {
          setSaveStatus('Local save failed');
        }
        return;
      }

      // Attempt cloud synchronization
      async function syncToCloud() {

        if (cancelled) return;

        try {

          await saveWorkspaceStateOnServer(
            workspace.id,
            stateData
          );

          if (!cancelled) {
            setSaveStatus('Synced to cloud');
          }

          // Stop retrying after successful synchronization
          if (retryTimer) {
            clearInterval(retryTimer);
            retryTimer = null;
          }

        } catch (error) {

          console.warn('Cloud sync failed. Will retry.', error);

          if (!cancelled) {
            setSaveStatus('Saved locally — retrying cloud sync');
          }

        }
      }

      // First synchronization attempt
      await syncToCloud();

      // Retry every 5 seconds if synchronization fails
      if (!cancelled && !retryTimer) {
        retryTimer = setInterval(syncToCloud, 5000);
      }
    }

    const timeout = setTimeout(saveAndSync, 500);

    return () => {
      cancelled = true;
      clearTimeout(timeout);

      if (retryTimer) {
        clearInterval(retryTimer);
      }
    };

  }, [content, activeTab, workflowStep, ready]);

  return (

    <div className="editor-page">

      <header className="editor-header">

        <button onClick={onBack}>
          ← Back to Dashboard
        </button>

        <h2>{workspace.name}</h2>

        <span>{saveStatus}</span>

      </header>

      <div className="editor-tabs">

        <button
          className={activeTab === 'editor' ? 'active' : ''}
          onClick={() => setActiveTab('editor')}
        >
          Editor
        </button>

        <button
          className={activeTab === 'notes' ? 'active' : ''}
          onClick={() => setActiveTab('notes')}
        >
          Notes
        </button>

        <button
          className={activeTab === 'tasks' ? 'active' : ''}
          onClick={() => setActiveTab('tasks')}
        >
          Workflow
        </button>

      </div>

      <main className="editor-content">

        {activeTab === 'editor' && (
          <>
            <h3>Workspace Editor</h3>

            <textarea
              placeholder="Start writing your work here..."
              value={content}
              onChange={(event) => setContent(event.target.value)}
            />
          </>
        )}

        {activeTab === 'notes' && (
          <div className="tab-placeholder">
            <h3>Notes</h3>
            <p>
              A separate notes editor is not included in this demo yet.
              Use the Editor tab for content that should be saved and recovered.
            </p>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="workflow-panel">
            <h3>Workflow Progress</h3>
            <p>
              Track your progress through a simple five-step workflow.
              This is a progress marker, not a task checklist.
            </p>

            <div
              className="workflow-progress"
              role="progressbar"
              aria-label="Workflow progress"
              aria-valuemin="1"
              aria-valuemax="5"
              aria-valuenow={workflowStep}
            >
              <div
                className="workflow-progress-fill"
                style={{ width: `${workflowStep * 20}%` }}
              />
            </div>

            <div className="workflow-steps">
              {['Plan', 'Create', 'Review', 'Refine', 'Complete'].map((stage, index) => (
                <span
                  className={index < workflowStep ? 'workflow-step complete' : 'workflow-step'}
                  key={stage}
                >
                  <span className="workflow-step-number">{index + 1}</span>
                  {stage}
                </span>
              ))}
            </div>

            <p className="workflow-current">
              Current step: <strong>{workflowStep} of 5</strong>
            </p>

            <div className="workflow-actions">
              <button
                disabled={workflowStep === 1}
                onClick={() => setWorkflowStep(step => step - 1)}
              >
                ← Previous
              </button>

              <button
                disabled={workflowStep === 5}
                onClick={() => setWorkflowStep(step => step + 1)}
              >
                Next →
              </button>
            </div>
          </div>
        )}

      </main>

    </div>

  );
}

export default WorkspaceEditor;

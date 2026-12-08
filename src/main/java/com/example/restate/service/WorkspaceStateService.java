package com.example.restate.service;

import org.springframework.stereotype.Service;

import com.example.restate.entity.Workspace;
import com.example.restate.entity.WorkspaceState;
import com.example.restate.repository.WorkspaceRepository;
import com.example.restate.repository.WorkspaceStateRepository;

@Service
public class WorkspaceStateService {

    private final WorkspaceStateRepository stateRepository;
    private final WorkspaceRepository workspaceRepository;

    public WorkspaceStateService(
            WorkspaceStateRepository stateRepository,
            WorkspaceRepository workspaceRepository) {
        this.stateRepository = stateRepository;
        this.workspaceRepository = workspaceRepository;
    }

    // Save or update workspace state
    public WorkspaceState saveState(Long workspaceId, String stateData) {

        Workspace workspace = workspaceRepository.findById(workspaceId)
                .orElseThrow(() -> new RuntimeException("Workspace not found"));

        WorkspaceState state = stateRepository
                .findByWorkspaceId(workspaceId)
                .orElse(new WorkspaceState());

        state.setWorkspace(workspace);
        state.setStateData(stateData);

        if (state.getId() != null) {
            state.setVersion(state.getVersion() + 1);
        }

        return stateRepository.save(state);
    }

    // Retrieve workspace state
    public WorkspaceState getState(Long workspaceId) {

        return stateRepository.findByWorkspaceId(workspaceId)
                .orElseThrow(() -> new RuntimeException("Workspace state not found"));
    }
}
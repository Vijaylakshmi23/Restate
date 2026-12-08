package com.example.restate.service;

import java.util.Objects;
import org.springframework.stereotype.Service;
import com.example.restate.entity.Workspace;
import com.example.restate.entity.WorkspaceState;
import com.example.restate.repository.WorkspaceRepository;
import com.example.restate.repository.WorkspaceStateRepository;

@Service
public class WorkspaceStateService {
    private final WorkspaceStateRepository stateRepository;
    private final WorkspaceRepository workspaceRepository;
    private final ActivityService activityService;

    public WorkspaceStateService(WorkspaceStateRepository stateRepository,
            WorkspaceRepository workspaceRepository, ActivityService activityService) {
        this.stateRepository = stateRepository;
        this.workspaceRepository = workspaceRepository;
        this.activityService = activityService;
    }

    public WorkspaceState saveState(Long workspaceId, String stateData) {
        Workspace workspace = workspaceRepository.findById(workspaceId)
                .orElseThrow(() -> new RuntimeException("Workspace not found"));

        WorkspaceState state = stateRepository.findByWorkspaceId(workspaceId)
                .orElse(new WorkspaceState());
        boolean changed = !Objects.equals(state.getStateData(), stateData);

        state.setWorkspace(workspace);
        state.setStateData(stateData);
        if (state.getId() != null && changed) {
            state.setVersion(state.getVersion() + 1);
        }

        WorkspaceState saved = stateRepository.save(state);
        if (changed) {
            activityService.record(workspace, "WORKSPACE_SAVED", "Workspace changes synchronized");
        }
        return saved;
    }

    public WorkspaceState getState(Long workspaceId) {
        return stateRepository.findByWorkspaceId(workspaceId)
                .orElseThrow(() -> new RuntimeException("Workspace state not found"));
    }
}
package com.example.restate.service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.example.restate.entity.Workspace;
import com.example.restate.repository.WorkspaceRepository;

@Service
public class WorkspaceService {
    private final WorkspaceRepository workspaceRepository;
    private final ActivityService activityService;

    public WorkspaceService(WorkspaceRepository workspaceRepository, ActivityService activityService) {
        this.workspaceRepository = workspaceRepository;
        this.activityService = activityService;
    }

    public Workspace createWorkspace(String name) {
        Workspace workspace = new Workspace();
        workspace.setName(name);
        Workspace saved = workspaceRepository.save(workspace);
        activityService.record(saved, "WORKSPACE_CREATED", "Created workspace");
        return saved;
    }

    public List<Workspace> getAllWorkspaces() {
        return workspaceRepository.findAll();
    }

    public Workspace getWorkspaceById(Long id) {
        return workspaceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Workspace not found"));
    }
}
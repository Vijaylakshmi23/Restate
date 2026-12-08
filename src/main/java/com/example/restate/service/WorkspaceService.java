package com.example.restate.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.restate.entity.Workspace;
import com.example.restate.repository.WorkspaceRepository;

@Service
public class WorkspaceService {

    private final WorkspaceRepository workspaceRepository;

    public WorkspaceService(WorkspaceRepository workspaceRepository) {
        this.workspaceRepository = workspaceRepository;
    }

    // Create a workspace
    public Workspace createWorkspace(String name) {
        Workspace workspace = new Workspace();
        workspace.setName(name);

        return workspaceRepository.save(workspace);
    }

    // Get all workspaces
    public List<Workspace> getAllWorkspaces() {
        return workspaceRepository.findAll();
    }

    // Get workspace by ID
    public Workspace getWorkspaceById(Long id) {
        return workspaceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Workspace not found"));
    }
}
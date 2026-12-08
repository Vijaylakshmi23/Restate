package com.example.restate.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.restate.entity.WorkspaceState;
import com.example.restate.service.WorkspaceStateService;

@RestController
@RequestMapping("/api/workspaces/{workspaceId}/state")
@CrossOrigin(origins = "http://localhost:5173")
public class WorkspaceStateController {

    private final WorkspaceStateService stateService;

    public WorkspaceStateController(WorkspaceStateService stateService) {
        this.stateService = stateService;
    }

    // Save or update workspace state
    @PutMapping
    public WorkspaceState saveState(
            @PathVariable Long workspaceId,
            @RequestBody StateRequest request) {

        return stateService.saveState(workspaceId, request.getStateData());
    }

    // Retrieve workspace state
    @GetMapping
    public WorkspaceState getState(@PathVariable Long workspaceId) {
        return stateService.getState(workspaceId);
    }

    // Request body class
    public static class StateRequest {

        private String stateData;

        public String getStateData() {
            return stateData;
        }

        public void setStateData(String stateData) {
            this.stateData = stateData;
        }
    }
}
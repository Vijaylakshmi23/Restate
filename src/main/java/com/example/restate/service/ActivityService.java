package com.example.restate.service;

import java.util.List;
import org.springframework.stereotype.Service;
import com.example.restate.entity.ActivityEvent;
import com.example.restate.entity.Workspace;
import com.example.restate.repository.ActivityEventRepository;

@Service
public class ActivityService {
    private final ActivityEventRepository repository;
    public ActivityService(ActivityEventRepository repository) { this.repository = repository; }

    public void record(Workspace workspace, String action, String details) {
        ActivityEvent event = new ActivityEvent();
        event.setWorkspaceId(workspace.getId());
        event.setWorkspaceName(workspace.getName());
        event.setAction(action);
        event.setDetails(details);
        repository.save(event);
    }

    public List<ActivityEvent> getRecentActivity() {
        return repository.findTop50ByOrderByCreatedAtDesc();
    }
}
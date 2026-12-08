package com.example.restate.controller;

import java.util.List;
import org.springframework.web.bind.annotation.*;
import com.example.restate.entity.ActivityEvent;
import com.example.restate.service.ActivityService;

@RestController
@RequestMapping("/api/activity")
@CrossOrigin(origins = "http://localhost:5173")
public class ActivityController {
    private final ActivityService activityService;
    public ActivityController(ActivityService activityService) { this.activityService = activityService; }

    @GetMapping
    public List<ActivityEvent> getRecentActivity() {
        return activityService.getRecentActivity();
    }
}
package com.example.restate.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.restate.entity.WorkspaceState;

public interface WorkspaceStateRepository
        extends JpaRepository<WorkspaceState, Long> {

    Optional<WorkspaceState> findByWorkspaceId(Long workspaceId);
}
package com.example.restate.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.restate.entity.Workspace;

public interface WorkspaceRepository extends JpaRepository<Workspace, Long> {

}
package com.example.todo.repository;

import com.example.todo.model.Todo;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TodoRepository extends JpaRepository<Todo, Long> {
    // Find all todos for a user
    List<Todo> findByUser_Username(String username);
    
    // Find todos for a user filtered by completion status
    List<Todo> findByUser_UsernameAndCompleted(String username, boolean completed);
    
    // Find todos for a user filtered by priority
    List<Todo> findByUser_UsernameAndPriority(String username, String priority);
    
    // Find todos for a user with null priority
    List<Todo> findByUser_UsernameAndPriorityIsNull(String username);
    
    // Find todos for a user filtered by both completion status and priority
    List<Todo> findByUser_UsernameAndCompletedAndPriority(String username, boolean completed, String priority);
    
    // Find todos for a user filtered by completion status and with null priority
    List<Todo> findByUser_UsernameAndCompletedAndPriorityIsNull(String username, boolean completed);
}

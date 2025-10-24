package com.example.todo.controller;

import com.example.todo.model.Todo;
import com.example.todo.model.User;
import com.example.todo.repository.TodoRepository;
import com.example.todo.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.List;

/**
 * Controller for managing Todo entities.
 */
@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:5173")
public final class TodoController {

    /**
     * Repository for Todo entities.
     */
    private final TodoRepository repository;
    /**
     * Repository for User entities.
     */
    private final UserRepository userRepository;

    /**
     * Constructs a new TodoController.
     *
     * @param todoRepository     the Todo repository
     * @param userRepo the User repository
     */
    public TodoController(TodoRepository todoRepository, UserRepository userRepo) {
        this.repository = todoRepository;
        this.userRepository = userRepo;
    }


    /**
     * Retrieves todos for the authenticated user, optionally filtered by completion status and priority.
     *
     * @param status optional filter parameter: "completed", "incomplete", or null for all
     * @param priority optional filter parameter: "HIGH", "MEDIUM", "LOW", "NONE" for null priority, or null for all
     * @return filtered list of todos
     */
    @GetMapping
    public List<Todo> getAll(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String priority) {
        
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        
        // Handle combined filtering by both status and priority
        if (status != null && priority != null) {
            // Special case for "NONE" priority (null priority)
            if (priority.equals("NONE")) {
                if (status.equals("completed")) {
                    return repository.findByUser_UsernameAndCompletedAndPriorityIsNull(username, true);
                } else if (status.equals("incomplete")) {
                    return repository.findByUser_UsernameAndCompletedAndPriorityIsNull(username, false);
                }
            } else {
                // Normal case with specific priority value
                if (status.equals("completed")) {
                    return repository.findByUser_UsernameAndCompletedAndPriority(username, true, priority);
                } else if (status.equals("incomplete")) {
                    return repository.findByUser_UsernameAndCompletedAndPriority(username, false, priority);
                }
            }
        }
        
        // Handle filtering by status only
        if (status != null) {
            if (status.equals("completed")) {
                return repository.findByUser_UsernameAndCompleted(username, true);
            } else if (status.equals("incomplete")) {
                return repository.findByUser_UsernameAndCompleted(username, false);
            }
        }
        
        // Handle filtering by priority only
        if (priority != null) {
            // Special case for "NONE" priority (null priority)
            if (priority.equals("NONE")) {
                return repository.findByUser_UsernameAndPriorityIsNull(username);
            } else {
                return repository.findByUser_UsernameAndPriority(username, priority);
            }
        }
        
        // Default: return all todos for the user
        return repository.findByUser_Username(username);
    }

    /**
     * Creates a new todo for the authenticated user.
     *
     * @param todo the todo to create
     * @return the created todo
     */
    @PostMapping
    public Todo create(@RequestBody final Todo todo) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        // ✅ Normalize empty string priority to null
        if ("".equals(todo.getPriority())) {
            todo.setPriority(null);
        }
        todo.setUser(user);
        return repository.save(todo);
    }

    /**
     * Updates a todo_item belonging to the authenticated user.
     *
     * @param id          the ID of the todo_item
     * @param updatedTodo the updated todo_item data
     * @return the updated todo_item
     */
    @PutMapping("/{id}")
    public Todo update(@PathVariable("id") final Long id, @RequestBody final Todo updatedTodo) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();

        return repository.findById(id)
                .filter(todo -> todo.getUser().getUsername().equals(username))
                .map(todo -> {
                    todo.setCompleted(updatedTodo.isCompleted());
                    todo.setTitle(updatedTodo.getTitle());
                    todo.setDescription(updatedTodo.getDescription());
                    todo.setDate(updatedTodo.getDate());
                    todo.setFolder(updatedTodo.getFolder());

                    // ✅ Normalize empty string priority to null
                    String priority = updatedTodo.getPriority();
                    todo.setPriority("".equals(priority) ? null : priority);
                    // Handle the priority field - Added for priority levels feature
                    // todo.setPriority(updatedTodo.getPriority());
                    return repository.save(todo);
                })
                .orElseThrow(() ->
                        new ResponseStatusException(HttpStatus.NOT_FOUND, "Todo not found or unauthorized"));
    }

    /**
     * Deletes a todo_item belonging to the authenticated user.
     *
     * @param id the ID of the todo_item
     */
    @DeleteMapping("/{id}")
    public void deleteTodo(@PathVariable("id") final Long id) {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();

        Todo todo = repository.findById(id)
                .filter(t -> t.getUser().getUsername().equals(username))
                .orElseThrow(() ->
                        new ResponseStatusException(HttpStatus.NOT_FOUND, "Todo not found or unauthorized"));

        repository.delete(todo);
    }
}
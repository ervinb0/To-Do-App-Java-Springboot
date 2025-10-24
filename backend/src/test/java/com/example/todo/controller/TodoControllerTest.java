package com.example.todo.controller;

import com.example.todo.model.Todo;
import com.example.todo.model.User;
import com.example.todo.repository.TodoRepository;
import com.example.todo.repository.UserRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.hamcrest.Matchers.hasSize;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class TodoControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private TodoRepository todoRepository;

    @MockBean
    private UserRepository userRepository;

    @Autowired
    private ObjectMapper objectMapper;

    private User testUser() {
        User user = new User();
        user.setId(1L);
        user.setUsername("testuser");
        user.setPassword("pass");
        user.setRole("USER");
        return user;
    }

    @Test
    @WithMockUser(username = "testuser")
    void shouldReturnListOfTodos() throws Exception {
        User user = testUser();
        Todo todo = new Todo();
        todo.setId(1L);
        todo.setTitle("Title");
        todo.setDescription("Desc");
        todo.setDate(LocalDate.parse("2024-12-12"));
        todo.setFolder("Work");
        todo.setCompleted(false);
        todo.setUser(user);

        when(todoRepository.findByUser_Username("testuser")).thenReturn(List.of(todo));

        mockMvc.perform(get("/api/todos"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].title").value("Title"));
    }

    @Test
    @WithMockUser(username = "testuser")
    void shouldCreateTodo() throws Exception {
        User user = testUser();

        Todo savedTodo = new Todo();
        savedTodo.setId(1L);
        savedTodo.setTitle("New Todo");
        savedTodo.setDescription("Description");
        savedTodo.setDate(LocalDate.parse("2025-01-01"));
        savedTodo.setFolder("Personal");
        savedTodo.setCompleted(false);
        savedTodo.setUser(user);

        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(user));
        when(todoRepository.save(any(Todo.class))).thenReturn(savedTodo);

        mockMvc.perform(post("/api/todos")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                        {
                          "title": "New Todo",
                          "description": "Description",
                          "date": "2025-01-01",
                          "folder": "Personal",
                          "completed": false
                        }
                        """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("New Todo"));
    }

    @Test
    @WithMockUser(username = "testuser")
    void shouldUpdateTodo() throws Exception {
        User user = testUser();
        Todo existingTodo = new Todo();
        existingTodo.setId(1L);
        existingTodo.setTitle("Old Title");
        existingTodo.setDescription("Old Description");
        existingTodo.setDate(LocalDate.of(2023, 1, 1));
        existingTodo.setFolder("Old Folder");
        existingTodo.setCompleted(false);
        existingTodo.setUser(user);

        when(todoRepository.findById(1L)).thenReturn(Optional.of(existingTodo));
        when(todoRepository.save(any(Todo.class))).thenAnswer(inv -> inv.getArgument(0));

        mockMvc.perform(put("/api/todos/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                        {
                          "title": "Updated Title",
                          "description": "Updated Description",
                          "date": "2025-06-01",
                          "folder": "Updated Folder",
                          "completed": true
                        }
                        """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Updated Title"));
    }

    @Test
    @WithMockUser(username = "testuser")
    void shouldDeleteTodo() throws Exception {
        User user = testUser();
        Todo todo = new Todo();
        todo.setId(1L);
        todo.setUser(user);

        when(todoRepository.findById(1L)).thenReturn(Optional.of(todo));

        mockMvc.perform(delete("/api/todos/1"))
                .andExpect(status().isOk());

        verify(todoRepository).delete(todo);
    }

    @Test
    @WithMockUser(username = "testuser")
    void shouldReturn404IfTodoNotFoundOnUpdate() throws Exception {
        when(todoRepository.findById(999L)).thenReturn(Optional.empty());

        mockMvc.perform(put("/api/todos/999")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                        {
                          "title": "Doesn't matter"
                        }
                        """))
                .andExpect(status().isNotFound());
    }
}
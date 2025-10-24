package com.example.todo;

import com.example.todo.model.Todo;
import com.example.todo.model.User;
import com.example.todo.repository.TodoRepository;
import com.example.todo.repository.UserRepository;
import com.example.todo.security.JwtUtil;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
public class TodoIntegrationTest {

    @Autowired
    private TestRestTemplate restTemplate;

    @Autowired
    private TodoRepository todoRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private PasswordEncoder passwordEncoder;

    private HttpHeaders authHeaders;

    @BeforeEach
    void setUp() {
        todoRepository.deleteAll();
        userRepository.deleteAll();

        // Create a test user with ROLE_USER
        User user = new User();
        user.setUsername("testuser");
        user.setPassword(passwordEncoder.encode("password"));
        user.setRole("ROLE_USER");
        userRepository.save(user);

        // Generate JWT token
        UserDetails userDetails = org.springframework.security.core.userdetails.User
                .withUsername(user.getUsername())
                .password(user.getPassword())
                .roles("USER")
                .build();

        String jwt = jwtUtil.generateToken(userDetails);

        authHeaders = new HttpHeaders();
        authHeaders.setContentType(MediaType.APPLICATION_JSON);
        authHeaders.setBearerAuth(jwt);
    }

    @Test
    void testCreateAndGetTodo() {
        Todo todo = new Todo();
        todo.setTitle("Test Todo");
        todo.setDescription("Testing integration");
        todo.setDate(LocalDate.now().plusDays(1));
        todo.setFolder("test");
        todo.setCompleted(false);

        HttpEntity<Todo> request = new HttpEntity<>(todo, authHeaders);

        ResponseEntity<Todo> postResponse = restTemplate.postForEntity("/api/todos", request, Todo.class);
        assertThat(postResponse.getStatusCode()).isEqualTo(HttpStatus.OK);

        ResponseEntity<Todo[]> getResponse = restTemplate.exchange(
                "/api/todos", HttpMethod.GET, new HttpEntity<>(authHeaders), Todo[].class);

        assertThat(getResponse.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(getResponse.getBody()).hasSize(1);
    }

    @Test
    void testUpdateTodo() {
        Todo todo = new Todo();
        todo.setTitle("Original");
        todo.setDescription("Original Desc");
        todo.setDate(LocalDate.now().plusDays(1));
        todo.setFolder("test");
        todo.setCompleted(false);
        todo.setUser(userRepository.findByUsername("testuser").orElseThrow());
        todo = todoRepository.save(todo);

        todo.setTitle("Updated Title");

        HttpEntity<Todo> request = new HttpEntity<>(todo, authHeaders);
        ResponseEntity<Todo> response = restTemplate.exchange(
                "/api/todos/" + todo.getId(),
                HttpMethod.PUT,
                request,
                Todo.class
        );

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(response.getBody()).isNotNull();
        assertThat(response.getBody().getTitle()).isEqualTo("Updated Title");
    }

    @Test
    void testDeleteTodo() {
        Todo todo = new Todo();
        todo.setTitle("To Be Deleted");
        todo.setDescription("Delete me");
        todo.setDate(LocalDate.now().plusDays(1));
        todo.setFolder("test");
        todo.setCompleted(false);
        todo.setUser(userRepository.findByUsername("testuser").orElseThrow());
        todo = todoRepository.save(todo);

        HttpEntity<Void> request = new HttpEntity<>(authHeaders);

        ResponseEntity<Void> response = restTemplate.exchange(
                "/api/todos/" + todo.getId(),
                HttpMethod.DELETE,
                request,
                Void.class
        );

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
        Optional<Todo> maybeTodo = todoRepository.findById(todo.getId());
        assertThat(maybeTodo).isEmpty();
    }
}

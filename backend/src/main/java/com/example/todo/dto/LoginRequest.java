package com.example.todo.dto;

/**
 * DTO representing a login request.
 */
public final class LoginRequest {

    /** Username for login. */
    private String username;

    /** Password for login. */
    private String password;

    /**
     * Default constructor.
     */
    public LoginRequest() {
    }

    /**
     * Constructs a new LoginRequest.
     *
     * @param user the username
     * @param pass the password
     */
    public LoginRequest(final String user, final String pass) {
        this.username = user;
        this.password = pass;
    }

    /**
     * Returns the username.
     *
     * @return the username
     */
    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {  // ADD THIS
        this.username = username;
    }
    /**
     * Returns the password.
     *
     * @return the password
     */
    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {  // ADD THIS
        this.password = password;
    }
}

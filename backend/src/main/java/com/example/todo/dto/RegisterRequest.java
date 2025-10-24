package com.example.todo.dto;

/**
 * DTO for user registration requests.
 */
public final class RegisterRequest {

    /** The username of the user. */
    private String username;

    /** The password of the user. */
    private String password;

    /**
     * Default constructor.
     */
    public RegisterRequest() {
        // No-arg constructor
    }

    /**
     * Constructs a RegisterRequest with the given credentials.
     *
     * @param inputUsername the username
     * @param inputPassword the password
     */
    public RegisterRequest(
            final String inputUsername, final String inputPassword) {
        this.username = inputUsername;
        this.password = inputPassword;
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

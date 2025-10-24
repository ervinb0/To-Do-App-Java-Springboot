package com.example.todo.dto;

/**
 * DTO representing an authentication response with a JWT token.
 */
public final class AuthResponse {

    /** JWT authentication token. */
    private String token;

    /**
     * Constructs a new AuthResponse.
     *
     * @param jwtToken the JWT token
     */
    public AuthResponse(final String jwtToken) {
        this.token = jwtToken;
    }

    /**
     * Returns the JWT token.
     *
     * @return the token
     */
    public String getToken() {
        return token;
    }
}

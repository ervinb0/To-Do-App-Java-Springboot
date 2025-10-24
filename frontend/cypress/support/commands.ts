Cypress.Commands.add('login', () => {
  window.localStorage.setItem('token', 'test-jwt-token');
});

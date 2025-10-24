beforeEach(() => {
  cy.login();      // set token in localStorage
  cy.visit('/');   // now visit the protected route
});


it('should add a new todo with valid input', () => {
  cy.get('[data-testid="input-title"]').type('Buy groceries');
  cy.get('[data-testid="input-description"]').type('Milk, eggs, bread');
  cy.get('[data-testid="input-date"]').type('2025-06-15');
  cy.get('[data-testid="input-folder"]').type('Shopping');
  cy.get('[data-testid="add-button"]').click();

  cy.contains('Buy groceries').should('exist');
});

it('should show an error if title or date is missing', () => {
  cy.get('[data-testid="input-title"]').clear();
  cy.get('[data-testid="input-date"]').clear();
  cy.get('[data-testid="add-button"]').click();

  cy.contains('Title and Date are required.').should('exist');
});

it('should mark a todo as completed', () => {

  cy.get('[data-testid="input-title"]').type('Finish homework');
  cy.get('[data-testid="input-date"]').type('2025-06-15');
  cy.get('[data-testid="add-button"]').click();

  cy.contains('Finish homework').parent().find('input[type="checkbox"]').check();

  cy.contains('Finish homework').parents('[data-testid^="todo-note-"]').should('have.class', 'completed');
});

it('should edit a todo and show error if invalid', () => {

  cy.get('[data-testid="input-title"]').type('Edit me');
  cy.get('[data-testid="input-date"]').type('2025-06-15');
  cy.get('[data-testid="add-button"]').click();

  cy.contains('Edit me').parent().find('[data-testid^="edit-button"]').click();

  cy.get('[data-testid="edit-title"]').clear();
  cy.get('[data-testid="save-edit"]').click();
  cy.contains('Title and Date are required.').should('exist');

  cy.get('[data-testid="edit-title"]').type('Edited title');
  cy.get('[data-testid="save-edit"]').click();

  cy.contains('Edited title').should('exist');
});

it('should delete a todo', () => {

  cy.get('[data-testid="input-title"]').type('Delete me');
  cy.get('[data-testid="input-date"]').type('2025-06-15');
  cy.get('[data-testid="add-button"]').click();

  cy.contains('Delete me').parent().find('[data-testid^="delete-button"]').click();

  cy.contains('Delete me').should('not.exist');
});

it('should filter todos by folder', () => {

  cy.get('[data-testid="input-title"]').type('Work task');
  cy.get('[data-testid="input-folder"]').type('Work');
  cy.get('[data-testid="input-date"]').type('2025-06-15');
  cy.get('[data-testid="add-button"]').click();

  cy.get('[data-testid="input-title"]').type('Home task');
  cy.get('[data-testid="input-folder"]').type('Home');
  cy.get('[data-testid="input-date"]').type('2025-06-15');
  cy.get('[data-testid="add-button"]').click();

  cy.get('[data-testid="folder-all"]').click();
  cy.contains('Work task').should('exist');
  cy.contains('Home task').should('exist');

  cy.contains('Work').click();
  cy.contains('Work task').should('exist');
  cy.contains('Home task').should('not.exist');

  cy.contains('Home').click();
  cy.contains('Home task').should('exist');
  cy.contains('Work task').should('not.exist');
});

it('should display "Overdue" or "Due Soon" status', () => {
  const today = new Date();
  const overdueDate = new Date(today);
  overdueDate.setDate(today.getDate() - 1); // yesterday

  const dueSoonDate = new Date(today);
  dueSoonDate.setDate(today.getDate() + 1); // tomorrow

  const format = (d: Date) => d.toISOString().split('T')[0];

  cy.visit('/');

  // Add overdue task
  cy.get('[data-testid="input-title"]').type('Overdue Task');
  cy.get('[data-testid="input-description"]').type('Overdue Desc');
  cy.get('[data-testid="input-date"]').type(format(overdueDate));
  cy.get('[data-testid="input-folder"]').type('TestFolder');
  cy.get('[data-testid="add-button"]').click();

  cy.contains('⚠️ Overdue!')
    .parents('[data-testid^="todo-note-"]')
    .should('exist');


  // Add due soon task
  cy.get('[data-testid="input-title"]').type('Due Soon Task');
  cy.get('[data-testid="input-description"]').type('Soon Desc');
  cy.get('[data-testid="input-date"]').type(format(dueSoonDate));
  cy.get('[data-testid="input-folder"]').type('TestFolder');
  cy.get('[data-testid="add-button"]').click();

  cy.contains('Due Soon')
    .parents('[data-testid^="todo-note-"]')
    .should('have.class', 'due-soon');

});

it('should filter todos by status', () => {

  // Clear all todos before test
  cy.get('.todo-note').each(($note) => {
    cy.wrap($note).find('[data-testid^="delete-button-"]').click();
  });

  // Add first (incomplete) todo
  cy.get('[data-testid="input-title"]').type('Todo 1');
  cy.get('[data-testid="input-description"]').type('Incomplete todo');
  cy.get('[data-testid="input-date"]').type('2025-06-15');
  cy.get('[data-testid="input-folder"]').type('FilterTest');
  cy.get('[data-testid="add-button"]').click();

  // Add second todo
  cy.get('[data-testid="input-title"]').type('Todo 2');
  cy.get('[data-testid="input-description"]').type('Complete this one');
  cy.get('[data-testid="input-date"]').type('2025-06-15');
  cy.get('[data-testid="input-folder"]').type('FilterTest');
  cy.get('[data-testid="add-button"]').click();

  // Mark "Todo 2" as completed
  cy.contains('Todo 2')
    .parents('[data-testid^="todo-note-"]')
    .find('input[type="checkbox"]')
    .check();

  // Filter completed
  cy.get('[data-testid="filter-completed"]').click();
  cy.contains('Todo 2').should('exist');
  cy.contains('Todo 1').should('not.exist');

  // Filter incomplete
  cy.get('[data-testid="filter-incomplete"]').click();
  cy.contains('Todo 1').should('exist');
  cy.contains('Todo 2').should('not.exist');

  // Show all again
  cy.get('[data-testid="filter-all"]').click();
  cy.contains('Todo 1').should('exist');
  cy.contains('Todo 2').should('exist');
});

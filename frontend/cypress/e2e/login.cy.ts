describe('Login', () => {
  it('Deve entrar com e-mail e senha corretos', () => {
    cy.intercept('POST', '**/usuarios/login').as('login')
    cy.login('enzo@zato.com', '123456')
    cy.wait('@login').its('response.statusCode').should('eq', 200)
    cy.contains('Olá,').should('be.visible')
    })

  it('Deve exibir mensagem de erro ao entrar com senha incorreta', () => {  
    cy.intercept('POST', '**/usuarios/login').as('login')
    cy.login('enzo@zato.com', '654321')
    cy.wait('@login').its('response.statusCode').should('eq', 401)
    cy.get('[data-test="mensagem-erro"]').should('have.text', 'E-mail ou senha inválidos.')
  })

  it('Deve exibir mensagem de erro na tentativa de acesso com e-mail inexistente', () => {  
    cy.intercept('POST', '**/usuarios/login').as('login')
    cy.login('inexistente@zato.com', '123456')
    cy.wait('@login').its('response.statusCode').should('eq', 401)
    cy.get('[data-test="mensagem-erro"]').should('have.text', 'E-mail ou senha inválidos.')
  })

  it('Deve redirecionar para o login ao acessar uma página sem estar logado', () => {
    cy.visit('/contas')
    cy.url().should('include', '/login')
  })

  it('Deve voltar para a tela de login ao clicar em Sair', () => {
    cy.login('enzo@zato.com', '123456')
    cy.contains('Olá,').should('be.visible')
    cy.get('[data-test="botao-sair"]').click()
    cy.url().should('include', '/login')
  })
})



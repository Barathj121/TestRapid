describe('GuidedProcess', () => {
  before(() => {
    cy.visit('/');
    cy.whenReady();
    cy.navigate('Guided Process');
  });

  beforeEach(() => {
    cy.whenReady();
  });

  it('should show the guided process home page', () => {
    cy.findAllByText('Personal Information');
    cy.findByText('01');
    cy.findAllByText('Job Details');
    cy.findByText('02');
    cy.findByText('Salary');
    cy.findByText('03');
    cy.findByText('Comments');
    cy.findByText('04');
    cy.findByText('Review and Submit');
    cy.findByText('05');
    cy.get('.oj-sp-guided-process-stripe').should('be.visible');
  });

  it('should start the guided-process', () => {
    cy.findByRole('button', { name: /Start/i }).scrollIntoView();
    cy.whenReady();
    cy.findByRole('button', { name: /Start/i }).should('be.visible').click();
    cy.whenReady();
    cy.findByRole('heading', { name: /Personal Information/i }).should('be.visible');
  });

  it('should validate Personal Information page', () => {
    cy.findByLabelText('Name').should('be.visible').should('have.value', 'Kenneth Walker');
    cy.findByLabelText('Email').should('be.visible').should('have.value', 'sendmail-test-discard@oracle.com');
    cy.findByLabelText('Phone').should('be.visible').should('have.value', '+1 1234567890');
    cy.findByLabelText('Ext').should('be.visible').should('have.value', '1234');
    cy.findByLabelText('Cost Center').should('be.visible').should('have.value', 'Oracle Design');
    cy.findByTestId('country').should('be.visible');
    cy.findByText('Item1').should('be.visible');
    cy.findByText('Item2').should('be.visible');
    cy.findByText('Item3').should('be.visible');
    cy.findByText('Item4').should('be.visible');
    cy.findByRole('button', { name: /Cancel/i }).should('be.visible');
    cy.findByRole('button', { name: /Save/i }).should('be.visible');
    cy.findByRole('button', { name: /Continue/i }).should('be.visible');
    cy.findByRole('button', { name: /Submit/i })
      .should('be.visible')
      .should('have.attr', 'disabled');
  });

  it('should click on Continue and navigate to Job Details page', () => {
    cy.findByRole('button', { name: /Continue/i }).click();
    cy.whenReady();
    cy.findByRole('heading', { name: /Job Details/i }).should('be.visible');
  });

  it('should validate Job Details page', () => {
    cy.findByLabelText('Job details').should('be.visible').should('have.value', 'Manager, Quality Assurance');
    cy.get('textarea').should('have.value', 'Please enter the description details.');
    cy.findByRole('checkbox', { name: 'Enable Salary Steps' }).check();
    cy.whenReady();
    cy.findByText('Bonus').should('be.visible');
    cy.findByRole('checkbox', { name: 'Enable Employment History Steps' }).check();
    cy.whenReady();
    cy.findByText('Employment history - 2018').should('be.visible');
    cy.findByText('Item1').should('be.visible');
    cy.findByText('Item2').should('be.visible');
    cy.findByRole('button', { name: /Cancel/i }).should('be.visible');
    cy.findByRole('button', { name: /Save/i }).should('be.visible');
    cy.findByRole('button', { name: /Skip/i }).should('be.visible');
    cy.findByRole('button', { name: /Continue/i }).should('be.visible');
    cy.findByRole('button', { name: /Submit/i })
      .should('be.visible')
      .should('have.attr', 'disabled');
  });

  it('should click on Continue and navigate to Salary page', () => {
    cy.findByRole('button', { name: /Continue/i }).click();
    cy.whenReady();
    cy.findByRole('heading', { name: /Salary/i }).should('be.visible');
  });

  it('should validate Salary page', () => {
    cy.findByTestId('salary').should('be.visible').should('have.value', '0.00');
    cy.findByTestId('salary').should('be.visible').should('have.attr', 'input-prefix', '$');
    cy.findByText('Item1').should('be.visible');
    cy.findByRole('button', { name: /Cancel/i }).should('be.visible');
    cy.findByRole('button', { name: /Save/i }).should('be.visible');
    cy.findByRole('button', { name: /Continue/i }).should('be.visible');
    cy.findByRole('button', { name: /Submit/i })
      .should('be.visible')
      .should('have.attr', 'disabled');
  });

  it('should click on Continue and navigate to Bonus page', () => {
    cy.findByRole('button', { name: /Continue/i }).click();
    cy.whenReady();
    cy.findByRole('heading', { name: /Bonus/i }).should('be.visible');
  });

  it('should validate Bonus page', () => {
    cy.findByTestId('bonus').should('be.visible').should('have.value', '0.00');
    cy.findByTestId('bonus').should('be.visible').should('have.attr', 'input-prefix', '$');
    cy.findByText('Item1').should('be.visible');
    cy.findByRole('button', { name: /Cancel/i }).should('be.visible');
    cy.findByRole('button', { name: /Save/i }).should('be.visible');
    cy.findByRole('button', { name: /Continue/i }).should('be.visible');
    cy.findByRole('button', { name: /Submit/i })
      .should('be.visible')
      .should('have.attr', 'disabled');
  });

  it('should click on Continue and navigate to Employment history - 2018 page', () => {
    cy.findByRole('button', { name: /Continue/i }).click();
    cy.whenReady();
    cy.findByRole('heading', { name: /Employment history - 2018/i }).should('be.visible');
  });

  it('should validate Employment history - 2018 page', () => {
    cy.findByLabelText('Employer Name').should('be.visible').should('have.value', 'Oracle');
    cy.findByLabelText('Position/Job Title').should('be.visible').should('have.value', 'Sr Principal QA Engineer');
    cy.findByLabelText('Contact Reference').should('be.visible').should('have.value', 'Peter Knapp');
    cy.get('textarea').should('have.value', 'Please enter the description details.');
    cy.findByText('Item1').should('be.visible');
    cy.findByText('Item2').should('be.visible');
    cy.findByText('Item3').should('be.visible');
    cy.findByText('Item4').should('be.visible');
    cy.findByRole('button', { name: /Cancel/i }).should('be.visible');
    cy.findByRole('button', { name: /Save/i }).should('be.visible');
    cy.findByRole('button', { name: /Continue/i }).should('be.visible');
    cy.findByRole('button', { name: /Submit/i })
      .should('be.visible')
      .should('have.attr', 'disabled');
  });

  it('should click on Continue and navigate to Employment history - 2016 page', () => {
    cy.findByRole('button', { name: /Continue/i }).click();
    cy.whenReady();
    cy.findByRole('heading', { name: /Employment history - 2016/i }).should('be.visible');
  });

  it('should validate Employment history - 2016 page - readonly', () => {
    cy.findByLabelText('Employer Name').should('be.visible');
    cy.get('#employerName').within(() => {
      cy.findByText('Oracle').should('have.attr', 'aria-readonly', 'true');
    });
    cy.findByLabelText('Position/Job Title').should('be.visible');
    cy.get('#position').within(() => {
      cy.findByText('Principal QA Engineer').should('have.attr', 'aria-readonly', 'true');
    });
    cy.findByLabelText('Contact Reference').should('be.visible');
    cy.get('#ref').within(() => {
      cy.findByText('Timothy Connors').should('have.attr', 'aria-readonly', 'true');
    });
    cy.get('#description').within(() => {
      cy.findByText('Please enter the description details.').should('have.class', 'ReadonlyTextFieldInputStyles_readOnlyTextFieldInputBase__ybkgi50');
    });
    cy.findByText('Item1').should('be.visible');
    cy.findByText('Item2').should('be.visible');
    cy.findByText('Item3').should('be.visible');
    cy.findByText('Item4').should('be.visible');
    cy.findByRole('button', { name: /Cancel/i }).should('be.visible');
    cy.findByRole('button', { name: /Save/i }).should('be.visible');
    cy.findByRole('button', { name: /Continue/i }).should('be.visible');
    cy.findByRole('button', { name: /Submit/i })
      .should('be.visible')
      .should('have.attr', 'disabled');
  });
  it('should validate Employment history - 2016 page', () => {
    cy.get('#edit').within(() => {
      cy.findByRole('button').click();
    });
    cy.findByLabelText('Employer Name').should('be.visible').should('have.value', 'Oracle');
    cy.findByLabelText('Position/Job Title').should('be.visible').should('have.value', 'Principal QA Engineer');
    cy.findByLabelText('Contact Reference').should('be.visible').should('have.value', 'Timothy Connors');
    cy.get('textarea').should('have.value', 'Please enter the description details.');
    cy.findByText('Item1').should('be.visible');
    cy.findByText('Item2').should('be.visible');
    cy.findByText('Item3').should('be.visible');
    cy.findByText('Item4').should('be.visible');
    cy.findByRole('button', { name: /Cancel/i }).should('be.visible');
    cy.findByRole('button', { name: /Save/i }).should('be.visible');
    cy.findByRole('button', { name: /Continue/i }).should('be.visible');
    cy.findByRole('button', { name: /Submit/i })
      .should('be.visible')
      .should('have.attr', 'disabled');
  });

  it('should click on Continue and navigate to Employment history - 2014 page', () => {
    cy.findByRole('button', { name: /Continue/i }).click();
    cy.whenReady();
    cy.findByRole('heading', { name: /Employment history - 2014/i }).should('be.visible');
  });

  it('should validate Employment history - 2014 page - readonly', () => {
    cy.findByLabelText('Employer Name').should('be.visible');
    cy.get('#employerName').within(() => {
      cy.findByText('Oracle').should('have.attr', 'aria-readonly', 'true');
    });
    cy.findByLabelText('Position/Job Title').should('be.visible');
    cy.get('#position').within(() => {
      cy.findByText('Senior QA Engineer').should('have.attr', 'aria-readonly', 'true');
    });
    cy.findByLabelText('Contact Reference').should('be.visible');
    cy.get('#ref').within(() => {
      cy.findByText('Peter Knapp').should('have.attr', 'aria-readonly', 'true');
    });
    cy.findByLabelText('Description').should('be.visible');
    cy.get('#description').within(() => {
      cy.findByText('Please enter the description details.').should('have.class', 'ReadonlyTextFieldInputStyles_readOnlyTextFieldInputBase__ybkgi50');
    });
    cy.findByText('Item1').should('be.visible');
    cy.findByText('Item2').should('be.visible');
    cy.findByText('Item3').should('be.visible');
    cy.findByText('Item4').should('be.visible');
    cy.findByRole('button', { name: /Cancel/i }).should('be.visible');
    cy.findByRole('button', { name: /Save/i }).should('be.visible');
    cy.findByRole('button', { name: /Continue/i }).should('be.visible');
    cy.findByRole('button', { name: /Submit/i })
      .should('be.visible')
      .should('have.attr', 'disabled');
  });

  it('should validate Employment history - 2014 page', () => {
    cy.get('#edit').within(() => {
      cy.findByRole('button').click();
    });
    cy.findByLabelText('Employer Name').should('be.visible').should('have.value', 'Oracle');
    cy.findByLabelText('Position/Job Title').should('be.visible').should('have.value', 'Senior QA Engineer');
    cy.findByLabelText('Contact Reference').should('be.visible').should('have.value', 'Peter Knapp');
    cy.get('textarea').should('have.value', 'Please enter the description details.');
    cy.findByText('Item1').should('be.visible');
    cy.findByText('Item2').should('be.visible');
    cy.findByText('Item3').should('be.visible');
    cy.findByText('Item4').should('be.visible');
    cy.findByRole('button', { name: /Cancel/i }).should('be.visible');
    cy.findByRole('button', { name: /Save/i }).should('be.visible');
    cy.findByRole('button', { name: /Continue/i }).should('be.visible');
    cy.findByRole('button', { name: /Submit/i })
      .should('be.visible')
      .should('have.attr', 'disabled');
  });

  it('should click on Continue and navigate to Employment history - 2013 page', () => {
    cy.findByRole('button', { name: /Continue/i }).click();
    cy.whenReady();
    cy.findByRole('heading', { name: /Employment history - 2013/i }).should('be.visible');
  });

  it('should validate Employment history - 2013 page - readonly', () => {
    cy.findByLabelText('Employer Name').should('be.visible');
    cy.get('#employerName').within(() => {
      cy.findByText('Oracle').should('have.attr', 'aria-readonly', 'true');
    });
    cy.findByLabelText('Position/Job Title').should('be.visible');
    cy.get('#position').within(() => {
      cy.findByText('QA Engineer').should('have.attr', 'aria-readonly', 'true');
    });
    cy.findByLabelText('Contact Reference').should('be.visible');
    cy.get('#ref').within(() => {
      cy.findByText('Camille Heiden').should('have.attr', 'aria-readonly', 'true');
    });
    cy.findByLabelText('Description').should('be.visible');
    cy.get('#description').within(() => {
      cy.findByText('Please enter the description details.').should('have.class', 'ReadonlyTextFieldInputStyles_readOnlyTextFieldInputBase__ybkgi50');
    });
    cy.findByText('Item1').should('be.visible');
    cy.findByText('Item2').should('be.visible');
    cy.findByText('Item3').should('be.visible');
    cy.findByText('Item4').should('be.visible');
    cy.findByRole('button', { name: /Cancel/i }).should('be.visible');
    cy.findByRole('button', { name: /Save/i }).should('be.visible');
    cy.findByRole('button', { name: /Continue/i }).should('be.visible');
    cy.findByRole('button', { name: /Submit/i })
      .should('be.visible')
      .should('have.attr', 'disabled');
  });

  it('should validate Employment history - 2013 page', () => {
    cy.get('#edit').within(() => {
      cy.findByRole('button').click();
    });
    cy.findByLabelText('Employer Name').should('be.visible').should('have.value', 'Oracle');
    cy.findByLabelText('Position/Job Title').should('be.visible').should('have.value', 'QA Engineer');
    cy.findByLabelText('Contact Reference').should('be.visible').should('have.value', 'Camille Heiden');
    cy.get('textarea').should('have.value', 'Please enter the description details.');
    cy.findByText('Item1').should('be.visible');
    cy.findByText('Item2').should('be.visible');
    cy.findByText('Item3').should('be.visible');
    cy.findByText('Item4').should('be.visible');
    cy.findByRole('button', { name: /Cancel/i }).should('be.visible');
    cy.findByRole('button', { name: /Save/i }).should('be.visible');
    cy.findByRole('button', { name: /Continue/i }).should('be.visible');
    cy.findByRole('button', { name: /Submit/i })
      .should('be.visible')
      .should('have.attr', 'disabled');
  });

  it('should click on Continue and navigate to Comments page', () => {
    cy.findByRole('button', { name: /Continue/i }).click();
    cy.whenReady();
    cy.findByTestId('comments').should('be.visible');
  });

  it('should validate Comments page', () => {
    cy.get('textarea').should('have.value', 'Please enter the description details.');
    cy.findByText('Item1').should('be.visible');
    cy.findByRole('button', { name: /Cancel/i }).should('be.visible');
    cy.findByRole('button', { name: /Save/i }).should('be.visible');
    cy.findByRole('button', { name: /Continue/i }).should('be.visible');
    cy.findByRole('button', { name: /Submit/i })
      .should('be.visible')
      .should('not.have.attr', 'disabled');
  });

  it('should click on Continue and navigate to Review and Submit page', () => {
    cy.findByRole('button', { name: /Continue/i }).click();
    cy.whenReady();
    cy.findByRole('heading', { name: /Review and Submit/i }).should('be.visible');
  });

  it('should validate Review and Submit page', () => {
    cy.findByLabelText('Name').should('be.visible').should('have.value', 'Kenneth Walker');
    cy.findByLabelText('Email').should('be.visible').should('have.value', 'sendmail-test-discard@oracle.com');
    cy.findByLabelText('Phone').should('be.visible').should('have.value', '+1 1234567890');
    cy.findByLabelText('Ext').should('be.visible').should('have.value', '1234');
    cy.findByLabelText('Cost Center').should('be.visible').should('have.value', 'Oracle Design');
    cy.findByTestId('country').should('be.visible');
    cy.findByLabelText('Job details').should('be.visible').should('have.value', 'Manager, Quality Assurance');
    cy.get('textarea').eq(0).should('have.value', 'Please enter the description details.');
    cy.findByTestId('salary').should('be.visible').should('have.value', '0.00');
    cy.findByTestId('salary').should('be.visible').should('have.attr', 'input-prefix', '$');
    cy.findByTestId('bonus').should('be.visible').should('have.value', '0.00');
    cy.findByTestId('bonus').should('be.visible').should('have.attr', 'input-prefix', '$');
    cy.get('textarea').eq(1).should('have.value', 'Please enter the description details.');
    cy.findByRole('button', { name: /Cancel/i }).should('be.visible');
    cy.findByRole('button', { name: /Save/i }).should('be.visible');
    cy.findByRole('button', { name: /Submit/i })
      .should('be.visible')
      .should('not.have.attr', 'disabled');
  });

  it('should click on Save of save dialog and stay on the  page', () => {
    cy.findByRole('button', { name: /Save/i }).click();
    cy.whenReady();
    cy.findByText('Save your changes?');
    cy.findByRole('button', { name: /Save/i }).click();
    cy.whenReady();
    cy.url().should('include', 'guided-process/step10');
  });

  it('should click on Discard of save dialog and stay on the  page', () => {
    cy.findByRole('button', { name: /Save/i }).click();
    cy.whenReady();
    cy.findByText('Save your changes?');
    cy.findByRole('button', { name: /Discard/i }).click();
    cy.whenReady();
    cy.url().should('include', 'guided-process/step10');
  });

  it('should click on Submit and navigate to completion page', () => {
    cy.findByRole('button', { name: /Submit/i }).click();
    cy.whenReady();
    cy.findByText('You’ve finished this task.');
    cy.findByText('Go to My Tasks').click();
    cy.whenReady();
    cy.url().should('include', 'home');
  });

  it('should click on Close of cancel dialog and navigate to home page', () => {
    cy.visit('/');
    cy.whenReady();
    cy.navigate('Guided Process');
    cy.findByRole('button', { name: /Cancel/i }).click();
    cy.whenReady();
    cy.findAllByText("If you leave now, your changes won't be saved.");
    cy.findByRole('button', { name: /CLose/i }).click();
    cy.whenReady();
    cy.url().should('include', 'home');
  });

  it('should click on Discard of cancel dialog  and navigate to home page', () => {
    cy.visit('/');
    cy.whenReady();
    cy.navigate('Guided Process');
    cy.findByRole('button', { name: /Cancel/i }).click();
    cy.whenReady();
    cy.findAllByText("If you leave now, your changes won't be saved.");
    cy.findByRole('button', { name: /Discard/i }).click();
    cy.whenReady();
    cy.url().should('include', 'home');
  });
});

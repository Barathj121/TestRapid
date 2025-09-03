/* eslint-disable */
//import { GbuButton } from '@gbu/rapid-components';

describe('GbuButton', () => {
  let props = {} as any;
  before(function () {
    props = {
      disabled: false,
      chroming: 'solid', //, 'outlined', 'borderless', 'callToAction', 'danger', 'full', 'half',
      label: 'Hello World',
      onojAction: cy.spy(),
    };
    console.log(props);
  });
  // it('Mount button', function () {
  //   cy.mount(<GbuButton {...props} />);
  //   cy.get('oj-button').should('have.text', 'Hello World');
  // });
  // it('onojAction button', function () {
  //   const onojActionSpy = cy.spy().as('onojActionSpy');
  //   cy.mount(<GbuButton {...props} onojAction={onojActionSpy} />);
  //   cy.get('oj-button').click();
  //   cy.get('@onojActionSpy').should('have.been.called');
  // });
  //
  // it('Rerender button', function () {
  //   const mounted = cy.mount(<GbuButton {...props} />);
  //   mounted.then(({ rerender }) => {
  //     rerender(<GbuButton disabled chroming={'borderless'} label={'Hello Oracle'} onojAction={cy.spy()} />);
  //   });
  //   cy.get('oj-button').should('have.text', 'Hello Oracle');
  //   cy.get('oj-button.oj-disabled').should('exist');
  // });
});

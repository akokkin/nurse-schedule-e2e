@smoke @preauth @login @negative
Feature: Sign in with a Nexuzhealth account
  As the product team
  I want invalid credentials to be rejected
  So that nobody can sign in with an unknown account

  Scenario: Sign in with a random email and password is rejected
    Given the Nexuzhealth Nurse app is on the welcome screen
    When I start the sign-in flow
    And I enter a random email and a random password
    And I submit the sign-in form
    Then I should see the sign-in error "Wrong email or password"
    And I should still be on the sign-in page
    And closing the sign-in page takes me back to the welcome screen

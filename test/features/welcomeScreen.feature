@smoke @preauth
Feature: Nexuzhealth Nurse welcome screen
  As a nurse who has not signed in yet
  I want to see the welcome screen and its options
  So that I can start the sign-in flow or read the legal information

  Background:
    Given the Nexuzhealth Nurse app is on the welcome screen

  Scenario: Welcome screen shows the title, message and sign-in button
    Then I should see the title "Welcome to Nexuzhealth Nurse"
    And I should see the message "Before using the application, you must sign in."
    And I should see the sign-in button "Sign in with Nexuzhealth account"
    And I should see the menu button

  Scenario: Popup menu lists the expected options
    When I open the popup menu
    Then I should see the menu options:
      | Review mode    |
      | OS Licenses    |
      | Terms of use   |
      | Privacy policy |
    And I close the popup menu

  Scenario: Sign in on an emulator requires a security acknowledgement
    When I tap the sign-in button
    Then I should see the emulator security warning
    And the "Acknowledge" button should be disabled
    When I tick the emulator risk checkbox
    Then the "Acknowledge" button should be enabled
    When I cancel the security warning
    Then I should see the title "Welcome to Nexuzhealth Nurse"

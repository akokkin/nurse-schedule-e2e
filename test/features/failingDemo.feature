@demo-fail @preauth
Feature: Failure reporting demo
  This feature fails on purpose to check that a failed step shows up in the Allure report
  together with a screenshot. It is excluded from the default run (tag @demo-fail).

  Scenario: The welcome title is checked against a wrong text
    Given the Nexuzhealth Nurse app is on the welcome screen
    Then I should see the title "This title does not exist"

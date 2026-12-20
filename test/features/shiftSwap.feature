@template @wip
Feature: Shift swap (hybrid API + UI template)
  Reference scenario showing how test data is seeded through the backend API
  and verified in the UI. It needs staging API access and real selectors, so it is
  excluded from the default run (tag @template).

  Scenario: A shift created through the API is visible in the calendar
    Given a shift titled "ICU Night Shift E2E" exists via the API
    When I open the shift calendar
    Then I should see the shift "ICU Night Shift E2E" in the calendar

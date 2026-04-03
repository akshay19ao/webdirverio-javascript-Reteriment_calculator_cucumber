Feature: Retirement Calculator

  Scenario: Valid input calculation
    Given I open the retirement calculator page
    When I enter valid user details
    And I click calculate
    Then I should see results

  Scenario: Invalid age validation
    Given I open the retirement calculator page
    When I enter invalid user details
    And I click calculate
    Then I should see error message
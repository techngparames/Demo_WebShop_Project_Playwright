Feature: User Registration

  Scenario: Register a new user successfully
    Given the user launches the Demo Web Shop application
    When the user navigates to the registration page
    And the user registers with valid details
    Then the registration should be successful
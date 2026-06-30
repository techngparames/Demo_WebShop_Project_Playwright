Feature: Login

  Scenario: Login with valid credentials
    Given the user is on the Demo Web Shop login page
    When the user enters valid login credentials
    And the user clicks the login button
    Then the user should be logged in successfully
Feature: Logout functionality

  Scenario: Logout from Demo Web Shop
    Given the user is logged in
    When the user logs out
    Then the user should be logged out successfully
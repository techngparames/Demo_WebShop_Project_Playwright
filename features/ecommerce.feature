Feature: Complete Shopping Flow

Scenario: End-to-End Shopping Flow

    Given the user launches the Demo Web Shop application
    When the user navigates to the registration page
    And the user registers with valid details
    Then the registration should be successful

    Given the user is on the Demo Web Shop home page
    When the user searches for "book"
    And the user adds the first product to the cart
    Then the product should be added to the shopping cart
    And the cart count should be updated

    When the user opens the shopping cart
    And the user accepts the terms and conditions
    And the user clicks the checkout button
    Then the checkout page should be displayed


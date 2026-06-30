Feature: Cart functionality on Demo Web Shop

  Background:
    Given the user is on the Demo Web Shop home page

  Scenario: Add a single product to cart from search results
    When the user searches for "book"
    And the user adds the first product to the cart
    Then the product should be added to the shopping cart
    And the cart count should be updated

  Scenario: Add multiple products to cart
    When the user searches for "book"
    And the user adds the first product to the cart
    And the user searches for "laptop"
    And the user adds the first product to the cart
    Then multiple products should be present in the cart
Feature: Search Product

  Scenario: Search for a valid product
    Given the user is on the Demo Web Shop home page
    When the user searches for "book"
    Then search results should be displayed
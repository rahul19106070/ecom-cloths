# Project Report: Smart Fashion – AI-Based Product Recommendation System

## 1. Project Overview

Smart Fashion is a fashion e-commerce web application enhanced with a content-based product recommendation feature. The application allows visitors to browse a small catalogue of clothing and accessories, view product information, manage a shopping cart, and receive product suggestions based on selected style preferences.

## 2. Problem Statement

Online stores may show the same catalogue to every visitor, even when people have different interests and shopping needs. Finding relevant products can therefore take extra time. This project explores how product descriptions and customer-selected preferences can be compared to produce more relevant suggestions.

## 3. Objectives

- Develop a responsive fashion-shopping interface.
- Organise products with names, categories, prices and descriptions.
- Provide product browsing, filtering, detail pages and cart functionality.
- Implement a content-based recommendation algorithm using text features.
- Explain recommendations using overlapping preference terms and similarity scores.

## 4. Technology Stack

- React 18 for reusable user-interface components.
- TypeScript for typed application logic.
- Vite for development and production builds.
- Tailwind CSS for responsive styling.
- React Router for page navigation.
- TF-IDF weighting and cosine similarity, implemented in TypeScript, for content-based recommendations.

## 5. System Design

The application is a client-side single-page application. Product information is held in a local TypeScript catalogue. The recommendation engine reads each product's name, category and description, together with selected user preferences. It tokenises the text, calculates term-frequency/inverse-document-frequency weights, creates vectors and compares them using cosine similarity. Products with higher similarity scores are shown first.

The current implementation does not use a remote AI service, a neural network, a trained deep-learning model, a server-side database, user accounts or a payment gateway. Recommendations are generated locally from the catalogue and the preferences selected in the interface.

## 6. Main Modules

- Home page: introduces the store and displays collections and featured products.
- Shop page: displays products and supports category, price and sorting controls.
- AI Stylist: collects category, occasion, style and budget preferences, then displays the top matching catalogue items.
- Product detail: displays information about an individual product.
- Cart: manages selected items in the browser application.
- Recommendation engine: performs tokenisation, TF-IDF weighting, cosine-similarity ranking and a short explanation for each suggestion.

## 7. Recommendation Process

1. The visitor selects a product category, occasion, style and budget preference.
2. The application combines these choices into a text query.
3. Product names, categories and descriptions are converted into tokens.
4. TF-IDF weights are calculated for the query and product documents.
5. Cosine similarity is calculated between the query vector and each product vector.
6. The three highest-ranked products are displayed with a similarity score and a short explanation.

## 8. Testing Plan

The following checks should be performed before submission:

- Confirm that the application starts using the documented development command.
- Open the Shop page and confirm that the product catalogue appears.
- Generate recommendations with different category and style selections.
- Confirm that the recommendation list and similarity scores update when preferences change and the button is pressed.
- Open a recommended product and check its product detail page.
- Add an item to the cart and check that cart quantity and totals update.
- Check the layout at desktop and mobile widths.
- Run the production build and resolve any reported errors.

Only tests actually completed should be marked as passed in the final submitted report.

## 9. Scope and Limitations

This is a prototype using a small, predefined product catalogue. The recommendation results depend on the quality and amount of product text. The selected budget is currently treated as a preference keyword, not a strict numerical price filter. The system does not learn from purchases or browsing history. The cart is managed on the client side; checkout is a demonstration interface and does not process real payments.

## 10. Future Enhancements

Possible future work includes connecting a server and database, adding secure user accounts, collecting consent-based interaction history, applying numerical budget filters, expanding the product catalogue, evaluating recommendations with a larger test set, and integrating a properly trained recommendation model.

## 11. Conclusion

Smart Fashion combines a responsive shopping interface with a transparent content-based recommendation prototype. The recommendation module uses established text-retrieval techniques—TF-IDF and cosine similarity—to rank products against preferences selected by a visitor. The project demonstrates frontend development, typed application logic, text processing and similarity-based ranking while clearly stating the limits of its current prototype.

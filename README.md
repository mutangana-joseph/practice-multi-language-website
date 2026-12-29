# Practice Multi-Language Website

## Purpose

Practice Multi-Language Website is a learning project built to understand how multilingual applications handle translations and language switching.

The project imitates a website that supports multiple languages. For this implementation, English and Kinyarwanda were used to practice loading translation content and dynamically updating the webpage when the user changes the selected language.

The main focus is understanding how JavaScript can retrieve external translation files, process the returned data, and update webpage content without reloading the entire page.

## Technologies Used

- **HTML** – Page structure and translation attributes.
- **CSS** – Styling, layout, loading overlay, and spinner.
- **JavaScript** – Language switching, Fetch API, DOM manipulation, and asynchronous operations.
- **Python / Flask** – Serving the application and its templates and static files.
- **JSON** – Storing translation content separately for each language.
- **Git** – Version control and tracking code improvements.

## Project Structure

```text
practice-multi-language-website/
│
├── app/

|   |
|   |
|   └──routes
│   ├── templates/
│   │   └── ...
│   │
│   └── static/
│       ├── css/
│       │   └── ...
│       │
│       ├── js/
│       │   └── translations.js
│       │
│       └── translations/
│           ├── en/
│           │   └── home.json
│           │
│           └── rw/
│               └── home.json
│
└── ...
```

## How It Works

The application uses separate JSON files to store translations for each supported language.

1. HTML elements that require translation are identified using `data-i18n` attributes.
2. JavaScript uses `querySelectorAll()` to find the elements that need their content translated.
3. When a language is selected, JavaScript uses Fetch API to request the corresponding JSON translation file.
4. The returned JSON data is processed and matched with the appropriate HTML elements.
5. The content of those elements is updated dynamically.
6. A loading overlay and spinner provide feedback while the translation file is being loaded.
7. If the request fails, an error message is displayed.

## What We Have Achieved

- Created a multilingual website structure.
- Implemented English and Kinyarwanda as supported languages.
- Created separate JSON translation files for each language.
- Used `data-i18n` attributes to associate HTML elements with translation keys.
- Used `querySelectorAll()` to select elements requiring translation.
- Implemented dynamic language switching between English and Kinyarwanda.
- Used Fetch API to retrieve external JSON translation files.
- Processed asynchronous requests using Promises and `.then()`.
- Checked HTTP responses before processing translation data.
- Dynamically updated webpage content without reloading the page.
- Implemented a loading overlay and spinner while translations are being retrieved.
- Added error handling for unsuccessful translation requests.
- Used parameterized functions to make translation loading reusable.
- Refactored duplicated language-loading logic into one reusable function.

## Approaches and Code Improvements

### 1. Separating Translation Content from JavaScript

Instead of writing translations directly inside JavaScript, translation content was stored in separate JSON files.

This keeps translation data separate from the logic responsible for loading and displaying it.

### 2. Using Data Attributes for Translation

The `data-i18n` attribute was used to identify which HTML elements should receive translated content.

This allowed JavaScript to locate and update multiple elements without hardcoding each element's selector.

### 3. Reusing One Function for Language Loading

Initially, separate blocks of code were used to handle loading translations for different languages.

After identifying the repeated logic, the implementation was refactored into:

```javascript
loadContents(language, loadingMessage, errorMessage)
```

The function accepts different values for each language while sharing the same loading logic.

This reduced duplication and made the code easier to maintain without changing its original behaviour.

### 4. Handling Loading and Error States

A loading overlay and spinner were introduced to provide feedback while translation files were being retrieved.

Error handling was also implemented to communicate when a translation request fails.

The loading state follows the actual Fetch operation rather than relying on an artificial delay.

## Learning Focus

This project provides practical experience with:

- Multilingual application structure.
- JavaScript Fetch API.
- Promises and asynchronous JavaScript.
- Loading and processing JSON files.
- DOM selection and manipulation.
- HTML custom data attributes.
- Dynamic content updates.
- HTTP response handling.
- Error handling.
- Reusable functions and function parameters.
- Identifying duplicated code.
- Refactoring without changing existing behaviour.
- Git commits and version control.
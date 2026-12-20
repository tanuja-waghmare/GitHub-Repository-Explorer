# GitHub Repository Explorer

A responsive web application that allows users to search GitHub profiles and explore their public repositories using the GitHub REST API.

## Project Overview

GitHub Repository Explorer is a frontend application developed to simplify the discovery of GitHub developers and their open-source projects.

Users can enter a GitHub username to retrieve profile information and public repositories. The application displays repository statistics, programming languages, stars, forks, and other relevant information.

The application also includes loading indicators, error handling, and repository sorting functionality.

## Features

- Search GitHub users by username.
- Fetch GitHub profile information.
- Display profile picture, name, username, and biography.
- Display followers and following counts.
- Fetch and display public repositories.
- Show repository stars, forks, and watchers.
- Display repository programming languages.
- Sort repositories by stars, name, and last updated date.
- Handle invalid usernames and API errors.
- Display loading indicators during API requests.
- Responsive design for desktop, tablet, and mobile devices.

## Technology Stack

**Frontend:**
- HTML5
- CSS3
- JavaScript (ES6+)

**API:**
- GitHub REST API

**Development Tools:**
- Visual Studio Code
- Git
- GitHub

## Project Structure

```text
GitHub-Repository-Explorer/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── README.md
└── .gitignore
```

## API Integration

This project uses the GitHub REST API.

**User Profile Endpoint:**

`https://api.github.com/users/{username}`

**Repositories Endpoint:**

`https://api.github.com/users/{username}/repos`

The application uses JavaScript Fetch API and asynchronous functions to retrieve and process API responses.

## How to Run the Project

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project directory:

   ```bash
   cd GitHub-Repository-Explorer
   ```

3. Open the project in Visual Studio Code.

4. Open `index.html` using the Live Server extension.

5. Enter a valid GitHub username in the search field.

6. Explore the developer profile and public repositories.

No backend installation or API key is required.

## Error Handling

The application handles:

- Empty username input.
- Invalid GitHub usernames.
- GitHub users not found.
- API rate-limit errors.
- Failed API requests.
- Users without public repositories.

## Future Improvements

- GitHub repository topic filtering.
- Pagination for large repository collections.
- Search repositories by programming language.
- Dark and light theme switching.
- GitHub authentication for higher API rate limits.

## Author

Developed as a Software Development Engineer Internship screening assignment.

## License

This project is open-source and available for educational purposes.
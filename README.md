# GitHub User Creation Date Fetcher

## Summary
This static web app allows users to input a GitHub username and fetch the account creation date using the GitHub API. The app is built with Bootstrap for responsive design and provides a simple interface for users to interact with.

## Setup (Local)
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/github-user-fetcher.git
   cd github-user-fetcher
   ```
2. Open `index.html` in your preferred web browser.

## Usage
1. Enter a GitHub username in the form with `id="github-user-seed123"`.
2. Optionally, append `?token=YOUR_PERSONAL_ACCESS_TOKEN` to the URL for authenticated requests.
3. Click the submit button to fetch and display the account creation date in the `#github-created-at` element.

## Code Explanation
- The form with `id="github-user-seed123"` captures the username input.
- A JavaScript function fetches user data from the GitHub API and extracts the account creation date.
- The creation date is displayed in the `#github-created-at` element in the format YYYY-MM-DD UTC.

## Deployment (GitHub Pages)
1. Push your code to a GitHub repository.
2. Navigate to the repository settings.
3. Under the "Pages" section, select the branch to deploy (usually `main` or `gh-pages`).
4. Access your deployed app at `https://yourusername.github.io/repository-name`.

## License (MIT)
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
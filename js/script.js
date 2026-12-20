


// DOM ELEMENTS

const searchForm = document.getElementById("searchForm");

const usernameInput = document.getElementById("usernameInput");

const searchButton = document.getElementById("searchButton");

const loading = document.getElementById("loading");

const errorMessage = document.getElementById("errorMessage");

const errorText = document.getElementById("errorText");

const emptyState = document.getElementById("emptyState");

const resultsSection = document.getElementById("resultsSection");

const repositoryList = document.getElementById("repositoryList");

const sortSelect = document.getElementById("sortSelect");

const noRepositories = document.getElementById("noRepositories");


// Store repositories for sorting

let repositories = [];




searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const username = usernameInput.value.trim();

    if (!username) {

        showError("Please enter a GitHub username.");

        return;

    }

    // Basic username validation

    const usernamePattern = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;

    if (!usernamePattern.test(username)) {

        showError("Please enter a valid GitHub username.");

        return;

    }

    fetchGitHubData(username);

});




async function fetchGitHubData(username) {

    showLoading();

    try {

        const userResponse = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}`
        );

        // Check user response

        if (userResponse.status === 404) {

            throw new Error(
                "GitHub user not found. Please check the username."
            );

        }

        if (userResponse.status === 403 || userResponse.status === 429) {

            throw new Error(
                "GitHub API rate limit reached. Please try again later."
            );

        }

        if (!userResponse.ok) {

            throw new Error(
                "Unable to fetch GitHub profile. Please try again."
            );

        }

        const userData = await userResponse.json();


        // Fetch repositories

        const repoResponse = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100&type=owner`
        );

        if (repoResponse.status === 403 || repoResponse.status === 429) {

            throw new Error(
                "GitHub API rate limit reached. Please try again later."
            );

        }

        if (!repoResponse.ok) {

            throw new Error(
                "Unable to fetch repositories. Please try again."
            );

        }

        const repoData = await repoResponse.json();


        // Store repository data

        repositories = repoData;


        // Display results

        displayUserProfile(userData);

        displayRepositories(repositories);

        hideLoading();

        resultsSection.classList.remove("hidden");

        emptyState.classList.add("hidden");

        errorMessage.classList.add("hidden");


    } catch (error) {

        hideLoading();

        resultsSection.classList.add("hidden");

        showError(error.message || "Something went wrong. Please try again.");

    }

}




function displayUserProfile(user) {

    document.getElementById("profileAvatar").src = user.avatar_url;

    document.getElementById("profileAvatar").alt =
        `${user.login}'s GitHub profile picture`;

    document.getElementById("profileName").textContent =
        user.name || user.login;

    const usernameLink = document.getElementById("profileUsername");

    usernameLink.textContent = `@${user.login}`;

    usernameLink.href = user.html_url;

    document.getElementById("profileBio").textContent =
        user.bio || "No biography available.";

    document.getElementById("followersCount").textContent =
        formatNumber(user.followers);

    document.getElementById("followingCount").textContent =
        formatNumber(user.following);

    document.getElementById("reposCount").textContent =
        formatNumber(user.public_repos);


    // Location

    document.getElementById("profileLocation").innerHTML =
        `<i class="fa-solid fa-location-dot"></i>
        ${escapeHTML(user.location || "Location not available")}`;


    // Company

    document.getElementById("profileCompany").innerHTML =
        `<i class="fa-solid fa-building"></i>
        ${escapeHTML(user.company || "Company not available")}`;


    // Joining date

    const joinedDate = new Date(user.created_at);

    document.getElementById("profileJoined").innerHTML =
        `<i class="fa-regular fa-calendar"></i>
        Joined ${joinedDate.toLocaleDateString("en-US", {
            month: "short",
            year: "numeric"
        })}`;


    // GitHub profile link

    document.getElementById("viewProfile").href = user.html_url;

}




function displayRepositories(repoData) {

    repositoryList.innerHTML = "";

    if (!repoData || repoData.length === 0) {

        noRepositories.classList.remove("hidden");

        repositoryList.classList.add("hidden");

        return;

    }

    noRepositories.classList.add("hidden");

    repositoryList.classList.remove("hidden");


    repoData.forEach(function (repo) {

        const card = document.createElement("article");

        card.className = "repo-card";


        // Repository title

        const title = document.createElement("div");

        title.className = "repo-title";

        const icon = document.createElement("i");

        icon.className = "fa-solid fa-book-bookmark";

        const link = document.createElement("a");

        link.href = repo.html_url;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        link.textContent = repo.name;


        title.appendChild(icon);

        title.appendChild(link);


        // Description

        const description = document.createElement("p");

        description.className = "repo-description";

        description.textContent =
            repo.description || "No description provided.";


        // Repository metadata

        const meta = document.createElement("div");

        meta.className = "repo-meta";


        // Language

        if (repo.language) {

            const language = document.createElement("span");

            const dot = document.createElement("span");

            dot.className = "language-dot";

            language.appendChild(dot);

            language.appendChild(
                document.createTextNode(repo.language)
            );

            meta.appendChild(language);

        }


        // Stars

        const stars = document.createElement("span");

        stars.innerHTML = `<i class="fa-regular fa-star"></i>
            ${formatNumber(repo.stargazers_count)}`;

        meta.appendChild(stars);


        // Forks

        const forks = document.createElement("span");

        forks.innerHTML = `<i class="fa-solid fa-code-fork"></i>
            ${formatNumber(repo.forks_count)}`;

        meta.appendChild(forks);


        // Watchers

        const watchers = document.createElement("span");

        watchers.innerHTML = `<i class="fa-regular fa-eye"></i>
            ${formatNumber(repo.watchers_count)}`;

        meta.appendChild(watchers);


        // Assemble card

        card.appendChild(title);

        card.appendChild(description);

        card.appendChild(meta);


        repositoryList.appendChild(card);

    });

}




sortSelect.addEventListener("change", function () {

    const sortType = sortSelect.value;

    let sortedRepositories = [...repositories];


    if (sortType === "stars") {

        sortedRepositories.sort(
            (a, b) => b.stargazers_count - a.stargazers_count
        );

    }


    else if (sortType === "name") {

        sortedRepositories.sort(
            (a, b) => a.name.localeCompare(b.name)
        );

    }


    else if (sortType === "updated") {

        sortedRepositories.sort(
            (a, b) =>
                new Date(b.updated_at) - new Date(a.updated_at)
        );

    }


    displayRepositories(sortedRepositories);

});




function showLoading() {

    loading.classList.remove("hidden");

    errorMessage.classList.add("hidden");

    resultsSection.classList.add("hidden");

    emptyState.classList.add("hidden");

    searchButton.disabled = true;

    searchButton.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> Searching';

}




function hideLoading() {

    loading.classList.add("hidden");

    searchButton.disabled = false;

    searchButton.innerHTML =
        '<i class="fa-solid fa-magnifying-glass"></i> Search';

}




function showError(message) {

    errorText.textContent = message;

    errorMessage.classList.remove("hidden");

    resultsSection.classList.add("hidden");

    emptyState.classList.add("hidden");

}




function formatNumber(number) {

    return new Intl.NumberFormat("en-US", {
        notation: "compact",
        maximumFractionDigits: 1
    }).format(number);

}




function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function (character) {

        const entities = {

            "&": "&amp;",

            "<": "&lt;",

            ">": "&gt;",

            '"': "&quot;",

            "'": "&#039;"

        };

        return entities[character];

    });

}
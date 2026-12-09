# Profile page flow

Proposed flow for viewing your own profile or another user's profile from the feed.

```mermaid
flowchart TD
    subgraph Feed["Feed page"]
        A["GET /posts"] --> B["Show posts with populated author ID and username"]
        B --> C["Click an author's name"]
        B --> D["Click My profile"]
    end

    C --> E["Navigate to /users/:userId"]
    D -->|Use logged-in userId| E

    subgraph Profile["Profile page"]
        E --> F["Read userId from URL"]
        F --> G["Request GET /users/:userId"]
    end

    subgraph API["API and database"]
        G --> H["Check the requested user ID"]
        H --> I["Find user"]
        I -->|Found| J["Find posts where post.user = userId"]
        J --> K["Return username, user ID, and posts"]
        I -->|Not found| L["Return 404"]
    end

    K --> M["Show username and posts using Post components"]
    L --> N["Show Profile not found"]
    G -->|Request fails| O["Show loading error"]
```

One profile route and page serve both your profile and other users' profiles. The `userId` in the URL determines which user to display.

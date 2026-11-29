# postsApp

React Native Expo app for viewing post and comments built using [JSONPlaceholder](https://jsonplaceholder.typicode.com)

- List of posts with comment counts
- Search posts by title or body
- View post detail screen with comments
- Save and view favorite posts

## Tech stack

| Purpose         | Library                     |
| --------------- | --------------------------- |
| Routing         | Expo Router (file-based)    |
| Networking/Data | Axios, TanStack Query       |
| Local State     | Zustand, AsyncStorage       |
| CSS             | NativeWind (Tailwind CSS 3) |
| Font and icons  | DM Sans, Ionicons           |

## Running the app

### Prerequisites

- Node.js
- [pnpm](https://pnpm.io/installation) - fast, disk efficient package manager

### Install dependencies

```bash
curl -fsSL https://get.pnpm.io | sh -
pnpm install
```

### Build and run

The app uses a development build. For the first run, build and install it on a simulator, emulator or device:

```bash
pnpm ios      # iOS
pnpm android  # Android
```

## Linting and formatting

```bash
pnpm lint          # ESLint
pnpm format        # format all files with Prettier
pnpm format:check  # check formatting without changing files
```

A pre-commit hook (Husky and lint-staged) runs ESLint and Prettier on staged files. `pnpm install` sets it up.

## Project structure

```
src/
├── api/                  # HTTP client and requests
├── app/                  # Core screens and layout navigation (Expo Router)
├── components/           # Reusable UI components
├── hooks/                # Data hooks and queries used by screens
├── stores/               # Zustand store (for favorite posts)
├── theme/                # Color palette
├── types/                # Post and comment types
└── global.css            # Tailwind entry point
tailwind.config.js        # Tailwind / NativeWind configuration
```

### `src/api/`

All network requests

| File          | Contents                       |
| ------------- | ------------------------------ |
| `client.ts`   | Shared Axios instance.         |
| `posts.ts`    | `getPosts()` and `getPost(id)` |
| `comments.ts` | `getComments(postId)`          |

### `src/app/`

Layout and core screens

| File             | Route         | Contents                                   |
| ---------------- | ------------- | ------------------------------------------ |
| `_layout.tsx`    | (root layout) | Stack navigator, header styles, status bar |
| `index.tsx`      | `/`           | Posts list, search and favorites filter    |
| `posts/[id].tsx` | `/posts/:id`  | A post and its comments                    |

### `src/components/`

UI child components used by the screens

- **`global/`** – shared UI: `AppBootstrap`, `Loading`, `ErrorState` and `FavoriteHeaderButton`
- **`posts/`** – posts list: `PostCard`, `PostSearchBar` and `PostListEmpty`
- **`postDetail/`** – detail screen: `PostDetailHeader` and `CommentCard`

### `src/hooks/`

Hooks that fetch data with `useQuery` and format it for a screen. Each returns the data along with `isLoading` and `error` state.

- `usePosts(search, favoritesOnly)` – all posts with comment counts
- `usePostDetail(postId)` – one post and its comments

### `src/stores/`

Local stored client state

- `useFavoritesStore.ts` – the IDs of favorite posts. The list is persisted to AsyncStorage under the `favorites` key

### `src/types/`

Shared data types, `post.ts`, `comment.ts`

### Theme and Tailwind

Components are styled with Tailwind classes through the `className` prop. The color palette is defined in the tailwind config and theme colors.

- `src/theme/colors.js` – the color palette, grouped into `surface`, `content`, `border`, `brand` and `status`. Use these named colors rather than hex values. Colors are available as classes, such as `bg-surface-card`, `text-content-primary` or `border-border-subtle`.
- `tailwind.config.js` – adds the palette and the DM Sans font families to the Tailwind theme. DM Sans font has the following family classes `font-sans-regular`, `font-sans-medium`, `font-sans-semibold` and `font-sans-bold`.

```

```

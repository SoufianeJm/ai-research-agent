# DeepSearch

An AI-powered deep search agent that researches the web and delivers cited, accurate answers.

## Setup

1. Install dependencies:

```bash
pnpm install
```

2. Install [Docker Desktop](https://www.docker.com/products/docker-desktop/)

3. Start the database:

```bash
./start-database.sh
```

4. Start the Redis server:

```bash
./start-redis.sh
```

5. Copy `.env.example` to `.env` and fill in the required environment variables.

6. Run database migrations:

```bash
pnpm db:push
```

7. Start the development server:

```bash
pnpm dev
```

# @org/dto

Shared Data Transfer Objects (DTOs) library for the einkaufsliste monorepo.

## Purpose

This package contains all DTOs that are shared between the frontend and backend applications. By keeping DTOs in a separate package, we ensure:

- **No circular dependencies**: Frontend and backend don't depend on each other
- **Type safety**: Both applications use the same type definitions
- **Single source of truth**: API contracts are defined in one place
- **Easy maintenance**: Changes to DTOs are automatically reflected in both apps

## Usage

### In Backend

```typescript
import { WelcomeDto } from '@org/dto';

const response: WelcomeDto = {
  message: 'Hello',
  timestamp: new Date(),
};
```

### In Frontend

```typescript
import { WelcomeDto } from '@org/dto';

const data: WelcomeDto = await fetch('/api').then((r) => r.json());
```

## Adding New DTOs

1. Create a new file in `src/lib/` (e.g., `user.dto.ts`)
2. Export it from `src/index.ts`
3. Use it in both frontend and backend

## Building

Run `nx build dto` to build the library.

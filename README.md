# swagger-typescript

Generate TypeScript types from Swagger/OpenAPI specifications.

## Installation

```bash
bun install
```

## Usage

```bash
bun run gen
```

The CLI will prompt for:
- Swagger/OpenAPI JSON URL
- Output directory (default: `./src/types/{hostname}`)
- Output file name (default: `{hostname}.ts`)

### Command Line Options

```bash
bun run cli.ts --url <url> --output <path> --name <name>
```

## Example

```bash
bun run gen
# Enter URL: https://api.example.com/docs
# Output: ./src/types/example-com/example-com.ts
```

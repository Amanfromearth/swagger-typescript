#!/usr/bin/env bun
import { Command } from "commander";
import inquirer from "inquirer";
import chalk from "chalk";
import ora from "ora";
import figlet from "figlet";
import { generateApi } from "swagger-typescript-api";
import path from "path";
import fs from "fs";

// Initialize the CLI program
const program = new Command();

/**
 * Displays the application banner using Figlet.
 */
const showBanner = () => {
  console.log(
    chalk.cyan(
      figlet.textSync("Swagger Gen", {
        horizontalLayout: "default",
        verticalLayout: "default",
      })
    )
  );
};

/**
 * Validates a URL string.
 * @param url The URL to validate.
 * @returns True if valid, string error message otherwise.
 */
const validateUrl = (url: string): boolean | string => {
  try {
    new URL(url);
    return true;
  } catch {
    return "Please enter a valid URL.";
  }
};

/**
 * Derives a default name from the URL hostname.
 * Replaces dots with hyphens.
 * @param url The URL to process.
 * @returns A string suitable for folder/file names.
 */
const deriveNameFromUrl = (url: string): string => {
  try {
    const hostname = new URL(url).hostname;
    return hostname.replace(/\./g, "-");
  } catch {
    return "api-types";
  }
};

/**
 * Normalizes the URL to point to the OpenAPI JSON spec.
 * @param url The input URL.
 * @returns The normalized URL.
 */
const normalizeUrl = (url: string): string => {
  try {
    const urlObj = new URL(url);

    // Remove hash
    urlObj.hash = "";

    // If it already points to a json/yaml file, return it
    if (urlObj.pathname.match(/\.(json|yaml|yml)$/i)) {
      return urlObj.toString();
    }

    // Remove trailing slash
    let pathname = urlObj.pathname.replace(/\/$/, "");

    // If path ends with /docs, append /openapi.json
    if (pathname.endsWith("/docs")) {
      pathname += "/openapi.json";
    } else {
      // Otherwise, assume it needs /docs/openapi.json appended
      // This covers the case where user provides just the base URL
      pathname += "/docs/openapi.json";
    }

    urlObj.pathname = pathname;
    return urlObj.toString();
  } catch {
    return url;
  }
};

/**
 * Main execution function.
 */
async function main() {
  showBanner();
  console.log(); // Spacing after banner

  program
    .name("swagger-gen")
    .description("Generate TypeScript types from a Swagger/OpenAPI URL")
    .version("1.0.0")
    .option("-u, --url <url>", "Swagger/OpenAPI JSON URL")
    .option("-o, --output <path>", "Output directory")
    .option("-n, --name <name>", "Output file name")
    .parse(process.argv);

  const options = program.opts();

  let url = options.url;
  let outputDir = options.output;
  let fileName = options.name;

  // Interactive mode if URL is not provided
  if (!url) {
    const urlAnswer = await inquirer.prompt([
      {
        type: "input",
        name: "url",
        message: "Enter the Swagger/OpenAPI JSON URL:",
        validate: validateUrl,
      },
    ]);
    url = urlAnswer.url;
  }

  // Normalize the URL
  const originalUrl = url;
  url = normalizeUrl(url);

  if (url !== originalUrl) {
    console.log(); // Spacing before normalization message
    console.log(chalk.yellow(`Normalized URL to: ${url}`));
    console.log(); // Spacing after normalization message
  }

  if (!outputDir || !fileName) {
    const derivedName = deriveNameFromUrl(url);

    if (!options.url) {
      // Only prompt if we are in interactive mode (no url arg initially)
      // But wait, we already asked for URL above.
      // We need to handle the flow where we might have just gotten the URL.

      const otherAnswers = await inquirer.prompt([
        {
          type: "input",
          name: "output",
          message: "Enter output directory:",
          default: `./src/types/${derivedName}`,
          when: !outputDir,
        },
        {
          type: "input",
          name: "name",
          message: "Enter output file name:",
          default: `${derivedName}.ts`,
          when: !fileName,
        },
      ]);

      if (!outputDir) outputDir = otherAnswers.output;
      if (!fileName) fileName = otherAnswers.name;
    } else {
      // Non-interactive defaults
      if (!outputDir) outputDir = `./src/types/${derivedName}`;
      if (!fileName) fileName = `${derivedName}.ts`;
    }
  }

  // Fallback if still empty (should cover all cases but good for safety)
  if (!outputDir) outputDir = `./src/types/${deriveNameFromUrl(url)}`;
  if (!fileName) fileName = `${deriveNameFromUrl(url)}.ts`;

  // Ensure output directory exists
  const resolvedOutputDir = path.resolve(process.cwd(), outputDir);
  if (!fs.existsSync(resolvedOutputDir)) {
    fs.mkdirSync(resolvedOutputDir, { recursive: true });
  }

  console.log(); // Spacing before spinner
  const spinner = ora(`Generating TypeScript types from ${url}...`).start();

  try {
    await generateApi({
      fileName: fileName,
      output: resolvedOutputDir,
      url: url,
      httpClientType: "fetch", // or 'axios'
      generateClient: false, // We only want types as per request "generate types"
      generateRouteTypes: true,
      generateResponses: true,
      extractRequestParams: true,
      extractRequestBody: true,
      extractEnums: true,
      unwrapResponseData: true,
      silent: true, // Reduce clutter from the library itself
    });

    spinner.succeed(
      chalk.green(
        `Successfully generated types in ${path.join(outputDir, fileName)}`
      )
    );
    console.log(); // Spacing after success
  } catch (error) {
    spinner.fail(chalk.red("Failed to generate types."));
    if (error instanceof Error) {
      console.error(chalk.red(error.message));
    } else {
      console.error(chalk.red(String(error)));
    }
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(chalk.red("An unexpected error occurred:"), err);
  process.exit(1);
});

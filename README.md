# Redirect Handler

This is a simple Cloudflare Worker created solely to serve as a redirect tool for my real website, [davidveluz.com](https://davidveluz.com).

## What it does
It intercepts traffic going to old or slightly misspelled domains (like `veludavid.com` and `www.veludavid.com`, or other `.dev` domains) and automatically redirects them to the equivalent path on `davidveluz.com` using a 301 Permanent Redirect. This ensures visitors always end up at the correct destination.

## The "Worker Wrangler" Thing
This project is powered by Cloudflare's ecosystem:
* **Cloudflare Workers**: Serverless functions that run at the edge of Cloudflare's global network. This means the redirects happen almost instantly, right near where the user is physically located.
* **Wrangler**: The official command-line tool (`CLI`) used to run, build, and deploy Cloudflare Workers. You use it to push your code from your computer to Cloudflare's network.

### Structure
* `src/index.js`: The actual code that performs the redirect. It reads the incoming request and spits out a 301 redirect response.
* `wrangler.jsonc`: The configuration file. It tells Wrangler the name of the worker and specifies what routes (like `veludavid.com/*`) should trigger this worker.

### Useful Commands

To test or deploy this worker (assuming you have your Cloudflare account logged in), you can run:

```bash
# To run a local development server to test changes
npx wrangler dev

# To deploy the worker live to Cloudflare
npx wrangler deploy
```

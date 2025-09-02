# AI Chat Workshop

This is a workshop for building an AI chat application.
The workshop will guide you through setting up a simple ChatGPT-like application to gain a basic understanding of how you can build AI applications.

Go to [TASKS.md](./TASKS.md) to get started with the workshop.

## Setup

### OpenAI API Key

This workshop uses OpenAI models, and will therefore need a OpenAI API key.
You can get a API key by going to [OpenAI's API Dashboard Settings](https://platform.openai.com/settings).
In the dashboard project settings there will be a menu entry for API Keys where you will be able to create an API key.
The default settings for the API key will work fine with this setup.

We will put this API key into our `.env.local` file.
If you don't already have one copy the template:

```shell
cp template.env.local .env.local
```

And then put your API key into the newly created `.env.local` file.

```
OPENAI_API_KEY=sk-proj-...
```

### Install and start the application


Install dependencies:

```shell
bun install
```

Run the application:

```shell
bun dev
```
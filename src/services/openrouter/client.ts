export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type ChatCompletionRequest = {
  messages: ChatMessage[];
  model?: string;
  temperature?: number;
  maxTokens?: number;
  jsonMode?: boolean;
  modalities?: Array<"text" | "image">;
  timeoutMs?: number;
};

export type ChatCompletionResult = {
  content: string;
  images: string[];
};

export class OpenRouterError extends Error {
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "OpenRouterError";
    this.status = status;
  }
}

type OpenRouterResponse = {
  choices?: Array<{
    message?: {
      content?: string;
      images?: Array<{ image_url?: { url?: string } }>;
    };
  }>;
};

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const DEFAULT_TEXT_MODEL = "openai/gpt-4.1";
const DEFAULT_IMAGE_MODEL = "google/gemini-2.5-flash-image";
const DEFAULT_TIMEOUT_MS = 60_000;

// GPT-5 / o-series are reasoning models: they reject any temperature other than
// the default (1), and they bill hidden reasoning tokens against the output cap —
// so a tight max_tokens can be fully consumed before any visible content is emitted.
function isReasoningModel(model: string): boolean {
  return /(^|\/)(gpt-5|o[13])(-|$)/.test(model);
}

function getApiKey(): string | undefined {
  return import.meta.env.VITE_OPENROUTER_API_KEY as string | undefined;
}

export function isConfigured(): boolean {
  return Boolean(getApiKey());
}

export function getTextModel(): string {
  return (
    (import.meta.env.VITE_OPENROUTER_MODEL as string | undefined) ??
    DEFAULT_TEXT_MODEL
  );
}

export function getImageModel(): string {
  return (
    (import.meta.env.VITE_OPENROUTER_IMAGE_MODEL as string | undefined) ??
    DEFAULT_IMAGE_MODEL
  );
}

function isTransient(error: unknown): boolean {
  if (error instanceof OpenRouterError) {
    return error.status === 429 || (error.status !== undefined && error.status >= 500);
  }

  // Network-level failures (fetch TypeError) are worth one retry; timeouts are not.
  return error instanceof TypeError;
}

export async function chatCompletion(
  request: ChatCompletionRequest,
): Promise<ChatCompletionResult> {
  try {
    return await performChatCompletion(request);
  } catch (error) {
    if (!isTransient(error)) {
      throw error;
    }

    return performChatCompletion(request);
  }
}

function buildRequestBody(
  model: string,
  request: ChatCompletionRequest,
): Record<string, unknown> {
  const reasoning = isReasoningModel(model);
  const body: Record<string, unknown> = {
    model,
    messages: request.messages,
  };

  // Reasoning models only accept the default temperature; sending 0.4 is a 400.
  if (request.temperature !== undefined && !reasoning) {
    body.temperature = request.temperature;
  }

  if (request.maxTokens !== undefined) {
    if (reasoning) {
      // Hidden reasoning tokens count against the cap, so give generous headroom
      // and use the reasoning-model param name.
      body.max_completion_tokens = Math.max(request.maxTokens, 8000);
    } else {
      body.max_tokens = request.maxTokens;
    }
  }

  if (request.jsonMode) {
    body.response_format = { type: "json_object" };
  }
  if (request.modalities) {
    body.modalities = request.modalities;
  }

  return body;
}

async function performChatCompletion(
  request: ChatCompletionRequest,
): Promise<ChatCompletionResult> {
  const apiKey = getApiKey();

  if (!apiKey) {
    throw new OpenRouterError("Missing VITE_OPENROUTER_API_KEY.");
  }

  const response = await fetch(OPENROUTER_URL, {
    method: "POST",
    signal: AbortSignal.timeout(request.timeoutMs ?? DEFAULT_TIMEOUT_MS),
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": window.location.origin,
      "X-Title": "Bounti AI Course Builder",
    },
    body: JSON.stringify(
      buildRequestBody(request.model ?? getTextModel(), request),
    ),
  });

  if (!response.ok) {
    throw new OpenRouterError(
      `OpenRouter returned ${response.status}`,
      response.status,
    );
  }

  const data = (await response.json()) as OpenRouterResponse;
  const message = data.choices?.[0]?.message;
  const images =
    message?.images
      ?.map((image) => image.image_url?.url)
      .filter((url): url is string => Boolean(url)) ?? [];

  if (!message || (!message.content && images.length === 0)) {
    throw new OpenRouterError("OpenRouter response did not include content.");
  }

  return {
    content: message.content ?? "",
    images,
  };
}

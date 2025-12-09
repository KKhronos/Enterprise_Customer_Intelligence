/**
 * Standalone LLM Integration
 * 
 * This module provides a unified interface for LLM calls that works with:
 * - OpenAI API (default)
 * - Azure OpenAI
 * - Any OpenAI-compatible API (e.g., Ollama, LocalAI, etc.)
 * 
 * Configuration via environment variables:
 * - LLM_API_KEY: Your API key
 * - LLM_API_URL: API endpoint (defaults to OpenAI)
 * - LLM_MODEL: Model name (defaults to gpt-4o-mini)
 */

export interface Message {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface LLMOptions {
  messages: Message[];
  temperature?: number;
  maxTokens?: number;
  responseFormat?: {
    type: "json_schema";
    json_schema: {
      name: string;
      strict: boolean;
      schema: Record<string, any>;
    };
  };
}

export interface LLMResponse {
  choices: Array<{
    message: {
      content: string | null;
      role: string;
    };
    finish_reason: string;
  }>;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

// Get configuration from environment
function getConfig() {
  return {
    apiKey: process.env.LLM_API_KEY || process.env.OPENAI_API_KEY || "",
    apiUrl: process.env.LLM_API_URL || "https://api.openai.com/v1/chat/completions",
    model: process.env.LLM_MODEL || "gpt-4o-mini",
  };
}

/**
 * Invoke LLM with messages
 * Works with OpenAI API and compatible endpoints
 */
export async function invokeLLM(options: LLMOptions): Promise<LLMResponse> {
  const config = getConfig();
  
  if (!config.apiKey) {
    console.warn("[LLM] No API key configured. Set LLM_API_KEY or OPENAI_API_KEY environment variable.");
    // Return a mock response for development
    return {
      choices: [{
        message: {
          content: JSON.stringify({
            summary: "AI analysis is not configured. Please set LLM_API_KEY environment variable.",
            recommendations: ["Configure OpenAI API key", "Or use a compatible LLM endpoint"],
          }),
          role: "assistant",
        },
        finish_reason: "stop",
      }],
    };
  }
  
  const requestBody: Record<string, any> = {
    model: config.model,
    messages: options.messages,
    temperature: options.temperature ?? 0.7,
  };
  
  if (options.maxTokens) {
    requestBody.max_tokens = options.maxTokens;
  }
  
  if (options.responseFormat) {
    requestBody.response_format = options.responseFormat;
  }
  
  try {
    const response = await fetch(config.apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify(requestBody),
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`LLM API error: ${response.status} - ${errorText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error("[LLM] Request failed:", error);
    throw error;
  }
}

/**
 * Simple text completion helper
 */
export async function generateText(prompt: string, systemPrompt?: string): Promise<string> {
  const messages: Message[] = [];
  
  if (systemPrompt) {
    messages.push({ role: "system", content: systemPrompt });
  }
  messages.push({ role: "user", content: prompt });
  
  const response = await invokeLLM({ messages });
  return response.choices[0]?.message?.content || "";
}

/**
 * JSON generation helper with schema validation
 */
export async function generateJSON<T>(
  prompt: string,
  schema: Record<string, any>,
  systemPrompt?: string
): Promise<T> {
  const messages: Message[] = [];
  
  if (systemPrompt) {
    messages.push({ role: "system", content: systemPrompt });
  }
  messages.push({ role: "user", content: prompt });
  
  const response = await invokeLLM({
    messages,
    responseFormat: {
      type: "json_schema",
      json_schema: {
        name: "response",
        strict: true,
        schema,
      },
    },
  });
  
  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("No content in LLM response");
  }
  
  return JSON.parse(content) as T;
}

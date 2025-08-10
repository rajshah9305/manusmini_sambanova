export interface SambaNovaMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface SambaNovaOptions {
  model?: string;
  maxTokens?: number;
  temperature?: number;
  stream?: boolean;
}

export interface StructuredSchema {
  [key: string]: unknown;
}

export class SambaNovaService {
  private apiKey: string;
  private baseUrl = 'https://api.sambanova.ai/v1';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async chat(
    messages: SambaNovaMessage[],
    options: SambaNovaOptions = {}
  ) {
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: options.model || 'Meta-Llama-3.1-70B-Instruct',
        messages,
        max_tokens: options.maxTokens || 4000,
        temperature: options.temperature || 0.7,
        stream: options.stream || false,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Failed to communicate with SambaNova API');
    }

    return response.json();
  }

  async generateStructuredResponse(prompt: string, schema: StructuredSchema) {
    const systemPrompt = `You are a helpful AI assistant. Respond with valid JSON that matches this schema: ${JSON.stringify(schema)}`;
    
    const response = await this.chat([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: prompt }
    ]);

    const content = response.choices[0].message.content;
    
    try {
      return JSON.parse(content);
    } catch {
      // Try to extract JSON from the response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('Failed to parse structured response');
    }
  }
}

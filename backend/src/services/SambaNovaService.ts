import axios from 'axios';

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
    try {
      const response = await axios.post(`${this.baseUrl}/chat/completions`, {
        model: options.model || 'Meta-Llama-3.1-70B-Instruct',
        messages,
        max_tokens: options.maxTokens || 4000,
        temperature: options.temperature || 0.7,
        stream: options.stream || false
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      return response.data;
    } catch (error: any) {
      console.error('SambaNova API Error:', error.response?.data || error.message);
      throw new Error(error.response?.data?.error?.message || 'Failed to communicate with SambaNova API');
    }
  }

  async generateStructuredResponse(prompt: string, schema: any) {
    const systemPrompt = `You are a helpful AI assistant. Respond with valid JSON that matches this schema: ${JSON.stringify(schema)}`;
    
    const response = await this.chat([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: prompt }
    ]);

    const content = response.choices[0].message.content;
    
    try {
      return JSON.parse(content);
    } catch (error) {
      // Try to extract JSON from the response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('Failed to parse structured response');
    }
  }

  async streamChat(
    messages: SambaNovaMessage[],
    options: SambaNovaOptions = {},
    onChunk: (chunk: string) => void
  ) {
    try {
      const response = await axios.post(`${this.baseUrl}/chat/completions`, {
        model: options.model || 'Meta-Llama-3.1-70B-Instruct',
        messages,
        max_tokens: options.maxTokens || 4000,
        temperature: options.temperature || 0.7,
        stream: true
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        responseType: 'stream'
      });

      return new Promise((resolve, reject) => {
        let fullContent = '';

        response.data.on('data', (chunk: Buffer) => {
          const lines = chunk.toString().split('\n');
          
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6);
              
              if (data === '[DONE]') {
                resolve(fullContent);
                return;
              }

              try {
                const parsed = JSON.parse(data);
                const content = parsed.choices?.[0]?.delta?.content;
                
                if (content) {
                  fullContent += content;
                  onChunk(content);
                }
              } catch (error) {
                // Ignore parsing errors for incomplete chunks
              }
            }
          }
        });

        response.data.on('error', (error: any) => {
          reject(error);
        });
      });
    } catch (error: any) {
      console.error('SambaNova Streaming Error:', error.response?.data || error.message);
      throw new Error(error.response?.data?.error?.message || 'Failed to stream from SambaNova API');
    }
  }
}

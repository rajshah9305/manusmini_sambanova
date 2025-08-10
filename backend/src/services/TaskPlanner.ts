import { SambaNovaService } from './SambaNovaService';

export interface TaskPlan {
  taskType: 'research' | 'analysis' | 'creation' | 'automation' | 'general';
  complexity: 'simple' | 'medium' | 'complex';
  estimatedSteps: number;
  plan: TaskStep[];
  requiredTools: string[];
  expectedOutput: string;
}

export interface TaskStep {
  step: number;
  action: string;
  description: string;
  tools: string[];
  estimatedTime: string;
}

export class TaskPlanner {
  constructor(private sambaService: SambaNovaService) {}

  async createPlan(userRequest: string): Promise<TaskPlan> {
    const planningPrompt = `You are a task planning AI. Break down this user request into a structured execution plan:

User Request: "${userRequest}"

Create a detailed plan with these steps:
1. Analysis - What exactly does the user want?
2. Research - What information do I need to gather?
3. Processing - How will I process/analyze the information?
4. Creation - What deliverable will I create?
5. Review - How will I ensure quality?

Respond with a JSON structure like this:
{
  "taskType": "research|analysis|creation|automation|general",
  "complexity": "simple|medium|complex",
  "estimatedSteps": 5,
  "plan": [
    {
      "step": 1,
      "action": "analyze_request",
      "description": "Understanding the user's requirements",
      "tools": ["reasoning"],
      "estimatedTime": "30s"
    }
  ],
  "requiredTools": ["web_search", "document_generator"],
  "expectedOutput": "A comprehensive research report with findings and recommendations"
}`;

    try {
      const response = await this.sambaService.chat([
        { role: 'system', content: planningPrompt },
        { role: 'user', content: userRequest }
      ]);

      // Try to parse JSON from response
      const content = response.choices[0].message.content;
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      } else {
        // Fallback plan if JSON parsing fails
        return this.createFallbackPlan(userRequest);
      }
    } catch (error) {
      console.error('Planning error:', error);
      return this.createFallbackPlan(userRequest);
    }
  }

  private createFallbackPlan(_userRequest: string): TaskPlan {
    return {
      taskType: "general",
      complexity: "medium",
      estimatedSteps: 4,
      plan: [
        {
          step: 1,
          action: "analyze_request",
          description: "Understanding your requirements",
          tools: ["reasoning"],
          estimatedTime: "30s"
        },
        {
          step: 2,
          action: "research",
          description: "Gathering relevant information",
          tools: ["web_search", "knowledge_base"],
          estimatedTime: "60s"
        },
        {
          step: 3,
          action: "process",
          description: "Processing and analyzing information",
          tools: ["reasoning", "analysis"],
          estimatedTime: "45s"
        },
        {
          step: 4,
          action: "generate_response",
          description: "Creating comprehensive response",
          tools: ["document_generator", "reasoning"],
          estimatedTime: "30s"
        }
      ],
      requiredTools: ["reasoning", "web_search", "analysis"],
      expectedOutput: "Comprehensive response addressing your request"
    };
  }

  async adaptPlan(originalPlan: TaskPlan, feedback: string): Promise<TaskPlan> {
    const adaptationPrompt = `Given this original task plan and feedback, adapt the plan accordingly:

Original Plan: ${JSON.stringify(originalPlan)}
Feedback: "${feedback}"

Provide an updated plan that addresses the feedback while maintaining the overall structure.`;

    try {
      const response = await this.sambaService.chat([
        { role: 'system', content: 'You are a task planning AI. Adapt plans based on feedback.' },
        { role: 'user', content: adaptationPrompt }
      ]);

      const content = response.choices[0].message.content;
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch (error) {
      console.error('Plan adaptation error:', error);
    }

    // Return original plan if adaptation fails
    return originalPlan;
  }

  async estimateComplexity(userRequest: string): Promise<'simple' | 'medium' | 'complex'> {
    const complexityPrompt = `Analyze this user request and classify its complexity:

Request: "${userRequest}"

Classify as:
- simple: Basic questions, single-step tasks, straightforward requests
- medium: Multi-step tasks, some research required, moderate complexity
- complex: Extensive research, multiple tools, sophisticated analysis required

Respond with only one word: simple, medium, or complex.`;

    try {
      const response = await this.sambaService.chat([
        { role: 'system', content: 'You are a task complexity analyzer.' },
        { role: 'user', content: complexityPrompt }
      ]);

      const complexity = response.choices[0].message.content.trim().toLowerCase();
      
      if (['simple', 'medium', 'complex'].includes(complexity)) {
        return complexity as 'simple' | 'medium' | 'complex';
      }
    } catch (error) {
      console.error('Complexity estimation error:', error);
    }

    return 'medium'; // Default fallback
  }
}

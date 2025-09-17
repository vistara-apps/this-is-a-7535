import OpenAI from 'openai';

export class AIService {
  constructor(apiKey) {
    if (!apiKey) {
      throw new Error('OpenAI API key is required');
    }
    
    this.openai = new OpenAI({
      apiKey: apiKey,
      baseURL: "https://openrouter.ai/api/v1",
      dangerouslyAllowBrowser: true,
    });
  }

  async generateStoryStarter(genre, themes, length = 'medium') {
    try {
      const prompt = `Generate a unique and compelling story starter for a ${genre} story. 
      Include these themes: ${themes.join(', ')}. 
      The response should include:
      1. A hook/opening situation
      2. A main character concept
      3. A central conflict or mystery
      4. A setting description
      
      Keep it ${length === 'short' ? 'concise (100-150 words)' : length === 'long' ? 'detailed (300-400 words)' : 'moderate (200-250 words)'}.
      Format as JSON with keys: hook, character, conflict, setting.`;

      const response = await this.openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are a creative writing assistant specializing in story development. Always respond with valid JSON.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 500
      });

      const content = response.choices[0].message.content;
      try {
        return JSON.parse(content);
      } catch {
        // Fallback if JSON parsing fails
        return {
          hook: content.substring(0, 100) + '...',
          character: 'A compelling protagonist with hidden depths',
          conflict: 'A mysterious challenge that threatens everything they hold dear',
          setting: 'A richly detailed world full of possibilities'
        };
      }
    } catch (error) {
      console.error('Error generating story starter:', error);
      throw new Error('Failed to generate story starter. Please check your API key and try again.');
    }
  }

  async generateWorldBuilding(type, existingLore = '') {
    try {
      const prompts = {
        history: 'Generate a rich historical timeline with major events, wars, discoveries, and cultural shifts.',
        magic: 'Create a detailed magic system including rules, limitations, different schools or types, and how it affects society.',
        culture: 'Develop cultural details including customs, traditions, social structure, beliefs, and daily life.',
        geography: 'Design geographical features including landscapes, climate, important locations, and how they shape civilization.',
        politics: 'Outline political systems, major factions, power structures, alliances, and current tensions.'
      };

      const prompt = `${prompts[type] || prompts.culture}
      
      ${existingLore ? `Build upon this existing lore: ${existingLore}` : ''}
      
      Make it original, detailed, and internally consistent. Format as a structured response with clear sections.`;

      const response = await this.openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are a world-building expert who creates rich, detailed fictional worlds with internal consistency.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 600
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Error generating world building:', error);
      throw new Error('Failed to generate world-building content. Please try again.');
    }
  }

  async generateCharacter(genre, role, traits = []) {
    try {
      const prompt = `Create a detailed character for a ${genre} story.
      Role: ${role}
      ${traits.length > 0 ? `Include these traits: ${traits.join(', ')}` : ''}
      
      Include:
      - Name and basic description
      - Personality traits and quirks
      - Background and motivation
      - Skills and abilities
      - Relationships and connections
      - Character arc potential
      
      Make them three-dimensional and compelling.`;

      const response = await this.openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are a character development specialist who creates memorable, three-dimensional fictional characters.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.8,
        max_tokens: 500
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('Error generating character:', error);
      throw new Error('Failed to generate character. Please try again.');
    }
  }
}
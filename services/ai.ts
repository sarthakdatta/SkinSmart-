// AI Service for SkinSmart - OpenRouter Integration
// This service will handle AI-powered skincare recommendations

import { AI_CONFIG } from '../config/ai';

export interface SkinConcern {
  id: string;
  label: string;
  severity?: 'mild' | 'moderate' | 'severe';
}

export interface BudgetRange {
  id: string;
  label: string;
  minPrice: number;
  maxPrice: number;
}

export interface ProductRecommendation {
  id: string;
  name: string;
  price: string;
  description: string;
  affiliateLink: string;
  category: string;
  image: string;
  ingredients?: string[];
  usage?: string;
}

export interface SkincareRoutine {
  morning: ProductRecommendation[];
  evening: ProductRecommendation[];
  tips: string[];
  totalCost: string;
  aiInsights?: string;
}

import productData from '../data/products.json';

const productDatabase = productData;

export class AIService {
  private apiKey?: string;
  private baseUrl = 'https://openrouter.ai/api/v1';
  private useRealAI = false; // Toggle for real AI vs mock data
  private lastApiCall = 0; // Track last API call time
  private apiCallCount = 0; // Track API calls in current window
  private readonly RATE_LIMIT_WINDOW = AI_CONFIG.RATE_LIMIT_WINDOW;
  private readonly MAX_CALLS_PER_WINDOW = AI_CONFIG.MAX_CALLS_PER_WINDOW;

  constructor(apiKey?: string) {
    this.apiKey = apiKey || AI_CONFIG.OPENROUTER_API_KEY;
    this.useRealAI = AI_CONFIG.USE_REAL_AI && !!this.apiKey;
  }

  // Generate personalized skincare routine
  async generateRoutine(
    symptoms: string[],
    budget: string,
    otherConcerns?: string
  ): Promise<SkincareRoutine> {
    // Store parameters for deterministic product selection
    this.lastSymptoms = [...symptoms];
    this.lastBudget = budget;
    this.productSelectionCounter = {}; // Reset counter for new generation
    
    try {
      if (this.useRealAI && this.apiKey) {
        // Check rate limiting
        if (!this.canMakeApiCall()) {
          console.log('Rate limit reached, using mock data');
          return await this.generateMockRoutine(symptoms, budget, otherConcerns);
        }
        
        return await this.generateAIRoutine(symptoms, budget, otherConcerns);
      } else {
        return await this.generateMockRoutine(symptoms, budget, otherConcerns);
      }
    } catch (error) {
      console.error('Error generating routine:', error);
      // Fallback to mock data
      return await this.generateMockRoutine(symptoms, budget, otherConcerns);
    }
  }

  private async generateAIRoutine(
    symptoms: string[],
    budget: string,
    otherConcerns?: string
  ): Promise<SkincareRoutine> {
    const budgetRange = this.getBudgetRange(budget);
    
    const prompt = this.buildAIPrompt(symptoms, budgetRange, otherConcerns);
    
    try {
      const aiResponse = await this.callOpenRouter(prompt);
      
      // Parse AI response and combine with product database
      const aiInsights = this.parseAIResponse(aiResponse);
      const recommendations = this.getProductRecommendations(symptoms, budgetRange, aiInsights);
      
      return {
        ...recommendations,
        aiInsights: aiInsights.summary
      };
    } catch (error) {
      // If it's a rate limit or timeout error, throw it to trigger fallback
      if (error instanceof Error && (error.message === 'RATE_LIMIT_EXCEEDED' || error.message === 'REQUEST_TIMEOUT')) {
        throw error;
      }
      
      // For other errors, log and continue with mock data
      console.error('AI routine generation failed, using mock data:', error);
      return this.generateMockRoutine(symptoms, budget, otherConcerns);
    }
  }

  private async generateMockRoutine(
    symptoms: string[],
    budget: string,
    otherConcerns?: string
  ): Promise<SkincareRoutine> {
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const budgetRange = this.getBudgetRange(budget);
    const recommendations = this.getProductRecommendations(symptoms, budgetRange);
    
    return recommendations;
  }

  private buildAIPrompt(symptoms: string[], budget: { min: number; max: number }, otherConcerns?: string): string {
    const symptomText = symptoms.join(', ');
    const budgetText = `$${budget.min}-$${budget.max}`;
    const concernsText = otherConcerns ? `\nAdditional concerns: ${otherConcerns}` : '';

    return `You are a professional dermatologist and skincare expert. Analyze the following skin concerns and provide personalized skincare advice:

Skin Concerns: ${symptomText}
Budget Range: ${budgetText}${concernsText}

Please provide:
1. A brief analysis of the skin concerns (2-3 sentences)
2. Key ingredients to look for that specifically address these concerns
3. Ingredients to avoid that might worsen these concerns
4. General skincare tips (3-4 tips)
5. For each product category (cleanser, serum, moisturizer, sunscreen, treatments), provide:
   - What to look for in that category for these specific concerns
   - Key ingredients that would be most beneficial
   - How to use products in that category for best results

Format your response as JSON:
{
  "analysis": "brief analysis of concerns",
  "keyIngredients": ["ingredient1", "ingredient2", "ingredient3"],
  "avoidIngredients": ["ingredient1", "ingredient2"],
  "tips": ["tip1", "tip2", "tip3", "tip4"],
  "categoryGuidance": {
    "cleanser": {
      "focus": "what to look for in cleansers for these concerns",
      "keyIngredients": ["ingredient1", "ingredient2"],
      "usage": "how to use cleansers effectively for these concerns"
    },
    "serum": {
      "focus": "what to look for in serums for these concerns", 
      "keyIngredients": ["ingredient1", "ingredient2"],
      "usage": "how to use serums effectively for these concerns"
    },
    "moisturizer": {
      "focus": "what to look for in moisturizers for these concerns",
      "keyIngredients": ["ingredient1", "ingredient2"], 
      "usage": "how to use moisturizers effectively for these concerns"
    },
    "sunscreen": {
      "focus": "what to look for in sunscreens for these concerns",
      "keyIngredients": ["ingredient1", "ingredient2"],
      "usage": "how to use sunscreens effectively for these concerns"
    },
    "treatments": {
      "focus": "what treatments would be most beneficial for these concerns",
      "keyIngredients": ["ingredient1", "ingredient2"],
      "usage": "how to use treatments effectively for these concerns"
    }
  },
  "summary": "2-3 sentence summary of recommendations"
}

Keep the response concise and practical. Focus on evidence-based recommendations that specifically address the user's skin concerns.`;
  }

  private parseAIResponse(response: string): any {
    try {
      // Try to extract JSON from the response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      // Fallback parsing
      return {
        analysis: response.substring(0, 200) + '...',
        keyIngredients: ['Hyaluronic Acid', 'Niacinamide', 'Ceramides'],
        avoidIngredients: ['Fragrance', 'Alcohol'],
        tips: [
          'Always patch test new products',
          'Introduce products gradually',
          'Use sunscreen daily',
          'Be patient with results'
        ],
        categoryGuidance: {
          cleanser: {
            focus: 'gentle cleansing that won\'t irritate your skin',
            keyIngredients: ['Ceramides', 'Glycerin', 'Hyaluronic Acid'],
            usage: 'Use morning and evening with gentle circular motions'
          },
          serum: {
            focus: 'targeted treatment for your specific concerns',
            keyIngredients: ['Niacinamide', 'Vitamin C', 'Hyaluronic Acid'],
            usage: 'Apply after cleansing and before moisturizing'
          },
          moisturizer: {
            focus: 'hydration and skin barrier support',
            keyIngredients: ['Ceramides', 'Hyaluronic Acid', 'Glycerin'],
            usage: 'Apply as the final step in your routine'
          },
          sunscreen: {
            focus: 'broad-spectrum protection for daily use',
            keyIngredients: ['Zinc Oxide', 'Titanium Dioxide', 'Avobenzone'],
            usage: 'Apply as the final step in your morning routine'
          },
          treatments: {
            focus: 'targeted solutions for your skin concerns',
            keyIngredients: ['Retinol', 'Azelaic Acid', 'Salicylic Acid'],
            usage: 'Use in the evening, start with lower concentrations'
          }
        },
        summary: response.substring(0, 150) + '...'
      };
    } catch (error) {
      console.error('Error parsing AI response:', error);
      return {
        analysis: 'AI analysis available',
        keyIngredients: ['Hyaluronic Acid', 'Niacinamide', 'Ceramides'],
        avoidIngredients: ['Fragrance', 'Alcohol'],
        tips: [
          'Always patch test new products',
          'Introduce products gradually',
          'Use sunscreen daily',
          'Be patient with results'
        ],
        categoryGuidance: {
          cleanser: {
            focus: 'gentle cleansing that won\'t irritate your skin',
            keyIngredients: ['Ceramides', 'Glycerin', 'Hyaluronic Acid'],
            usage: 'Use morning and evening with gentle circular motions'
          },
          serum: {
            focus: 'targeted treatment for your specific concerns',
            keyIngredients: ['Niacinamide', 'Vitamin C', 'Hyaluronic Acid'],
            usage: 'Apply after cleansing and before moisturizing'
          },
          moisturizer: {
            focus: 'hydration and skin barrier support',
            keyIngredients: ['Ceramides', 'Hyaluronic Acid', 'Glycerin'],
            usage: 'Apply as the final step in your routine'
          },
          sunscreen: {
            focus: 'broad-spectrum protection for daily use',
            keyIngredients: ['Zinc Oxide', 'Titanium Dioxide', 'Avobenzone'],
            usage: 'Apply as the final step in your morning routine'
          },
          treatments: {
            focus: 'targeted solutions for your skin concerns',
            keyIngredients: ['Retinol', 'Azelaic Acid', 'Salicylic Acid'],
            usage: 'Use in the evening, start with lower concentrations'
          }
        },
        summary: 'Personalized recommendations based on your skin concerns'
      };
    }
  }

  private getProductRecommendations(symptoms: string[], budget: { min: number; max: number }, aiInsights?: any) {
    const morning: ProductRecommendation[] = [];
    const evening: ProductRecommendation[] = [];
    
    // Always include cleanser
    const cleanser = this.selectBestCleanser(symptoms, budget);
    const cleanserWithDescription = this.addSymptomSpecificDescription(cleanser, 'cleanser', symptoms, aiInsights);
    morning.push(cleanserWithDescription);
    evening.push(cleanserWithDescription);
    
    // Add serums based on symptoms and AI insights
    const serums = this.selectSerums(symptoms, budget, aiInsights);
    const morningSerumsWithDescriptions = serums.morning.map(serum => 
      this.addSymptomSpecificDescription(serum, 'serum', symptoms, aiInsights)
    );
    const eveningSerumsWithDescriptions = serums.evening.map(serum => 
      this.addSymptomSpecificDescription(serum, 'serum', symptoms, aiInsights)
    );
    morning.push(...morningSerumsWithDescriptions);
    evening.push(...eveningSerumsWithDescriptions);
    
    // Add moisturizer
    const moisturizer = this.selectMoisturizer(symptoms, budget);
    const moisturizerWithDescription = this.addSymptomSpecificDescription(moisturizer, 'moisturizer', symptoms, aiInsights);
    if (moisturizer.category.includes('SPF')) {
      morning.push(moisturizerWithDescription);
    } else {
      evening.push(moisturizerWithDescription);
    }
    
    // Add sunscreen if not already included
    if (!morning.some(p => p.category === 'Sunscreen')) {
      const sunscreen = this.selectSunscreen(symptoms, budget);
      const sunscreenWithDescription = this.addSymptomSpecificDescription(sunscreen, 'sunscreen', symptoms, aiInsights);
      morning.push(sunscreenWithDescription);
    }
    
    // Add treatments for specific concerns
    const treatments = this.selectTreatments(symptoms, budget);
    const treatmentsWithDescriptions = treatments.map(treatment => 
      this.addSymptomSpecificDescription(treatment, 'treatments', symptoms, aiInsights)
    );
    evening.push(...treatmentsWithDescriptions);
    
    const totalCost = this.calculateTotalCost([...morning, ...evening]);
    const tips = this.generateTips(symptoms, aiInsights);
    
    return {
      morning,
      evening,
      tips,
      totalCost
    };
  }

  private addSymptomSpecificDescription(
    product: ProductRecommendation, 
    category: string, 
    symptoms: string[], 
    aiInsights?: any
  ): ProductRecommendation {
    const categoryGuidance = aiInsights?.categoryGuidance?.[category];
    
    // Get relevant symptoms for this category
    const relevantSymptoms = this.getRelevantSymptomsForCategory(symptoms, category);
    const symptomBenefits = this.getSymptomBenefitsForCategory(relevantSymptoms, category);
    
    // Remove duplicates and create unique bullet points
    const uniqueBenefits = [...new Set(symptomBenefits)];
    
    // Only show bullet points, no paragraph description
    const personalizedDescription = uniqueBenefits.length > 0 ? uniqueBenefits.join('\n') : '';
    
    return {
      ...product,
      description: personalizedDescription
    };
  }

  private getRelevantSymptomsForCategory(symptoms: string[], category: string): string[] {
    // Map symptoms to categories they're most relevant for
    const categorySymptomMap: { [key: string]: string[] } = {
      'cleanser': ['acne', 'oiliness', 'sensitivity', 'dryness', 'redness', 'enlargedPores', 'dullness', 'texture', 'roughness', 'cloggedPores', 'flakiness', 'burning', 'stinging', 'crowFeet', 'foreheadLines', 'marionetteLines', 'eyeBags', 'darkCircles', 'puffyEyes', 'dryLips', 'chappedLips', 'lipLines'],
      'serum': ['darkSpots', 'fineLines', 'acne', 'dryness', 'lossFirmness', 'hyperpigmentation', 'redness', 'oiliness', 'enlargedPores', 'dullness', 'texture', 'cloggedPores', 'flakiness', 'burning', 'stinging', 'crowFeet', 'foreheadLines', 'marionetteLines', 'eyeBags', 'darkCircles', 'puffyEyes', 'dryLips', 'chappedLips', 'lipLines'],
      'moisturizer': ['dryness', 'sensitivity', 'oiliness', 'lossFirmness', 'redness', 'enlargedPores', 'texture', 'roughness', 'cloggedPores', 'flakiness', 'burning', 'stinging', 'crowFeet', 'foreheadLines', 'marionetteLines', 'eyeBags', 'darkCircles', 'puffyEyes', 'dryLips', 'chappedLips', 'lipLines'],
      'sunscreen': ['darkSpots', 'fineLines', 'sensitivity', 'hyperpigmentation', 'acne', 'oiliness', 'lossFirmness', 'crowFeet', 'foreheadLines', 'marionetteLines', 'eyeBags', 'darkCircles', 'puffyEyes', 'dryLips', 'chappedLips', 'lipLines'],
      'treatments': ['acne', 'fineLines', 'darkSpots', 'redness', 'lossFirmness', 'hyperpigmentation', 'enlargedPores', 'dullness', 'texture', 'roughness', 'cloggedPores', 'flakiness', 'burning', 'stinging', 'crowFeet', 'foreheadLines', 'marionetteLines', 'eyeBags', 'darkCircles', 'puffyEyes', 'dryLips', 'chappedLips', 'lipLines']
    };
    
    const relevantSymptoms = categorySymptomMap[category] || [];
    return symptoms.filter(symptom => relevantSymptoms.includes(symptom));
  }

  private getSymptomBenefitsForCategory(symptoms: string[], category: string): string[] {
    const benefits: string[] = [];
    
    const benefitMap: { [key: string]: { [category: string]: string } } = {
      'dryness': {
        'cleanser': '• Prevents moisture stripping',
        'serum': '• Attracts water to skin',
        'moisturizer': '• Seals in hydration',
        'sunscreen': '• Won\'t dry out skin',
        'treatments': '• Repairs moisture barrier'
      },
      'oiliness': {
        'cleanser': '• Removes excess sebum',
        'serum': '• Regulates oil glands',
        'moisturizer': '• Lightweight, non-greasy',
        'sunscreen': '• Mattifying formula',
        'treatments': '• Controls shine'
      },
      'acne': {
        'cleanser': '• Unclogs pores',
        'serum': '• Kills acne bacteria',
        'moisturizer': '• Non-comedogenic',
        'sunscreen': '• Won\'t cause breakouts',
        'treatments': '• Reduces inflammation'
      },
      'redness': {
        'cleanser': '• Calms irritation',
        'serum': '• Strengthens skin barrier',
        'moisturizer': '• Soothes inflammation',
        'sunscreen': '• Gentle for sensitive skin',
        'treatments': '• Reduces visible redness'
      },
      'darkSpots': {
        'cleanser': '• Gentle exfoliation',
        'serum': '• Inhibits melanin production',
        'moisturizer': '• Supports skin renewal',
        'sunscreen': '• Prevents UV darkening',
        'treatments': '• Fades existing spots'
      },
      'hyperpigmentation': {
        'cleanser': '• Brightens skin',
        'serum': '• Blocks pigment transfer',
        'moisturizer': '• Evens skin tone',
        'sunscreen': '• Prevents further darkening',
        'treatments': '• Targets melanin production'
      },
      'fineLines': {
        'cleanser': '• Gentle cleansing for aging skin',
        'serum': '• Stimulates collagen',
        'moisturizer': '• Plumps fine lines',
        'sunscreen': '• Prevents photoaging',
        'treatments': '• Increases cell turnover'
      },
      'lossFirmness': {
        'cleanser': '• Gentle cleansing for mature skin',
        'serum': '• Boosts collagen synthesis',
        'moisturizer': '• Improves elasticity',
        'sunscreen': '• Prevents collagen breakdown',
        'treatments': '• Stimulates fibroblasts'
      },
      'sensitivity': {
        'cleanser': '• Fragrance-free formula',
        'serum': '• Strengthens barrier function',
        'moisturizer': '• Hypoallergenic',
        'sunscreen': '• Mineral-based protection',
        'treatments': '• Reduces reactivity'
      },
      'enlargedPores': {
        'cleanser': '• Deep pore cleansing',
        'serum': '• Minimizes pore appearance',
        'moisturizer': '• Refines texture',
        'sunscreen': '• Non-pore-clogging',
        'treatments': '• Exfoliates dead cells'
      },
      'dullness': {
        'cleanser': '• Removes dead skin',
        'serum': '• Brightens complexion',
        'moisturizer': '• Improves radiance',
        'sunscreen': '• Prevents dulling',
        'treatments': '• Promotes cell renewal'
      },
      'texture': {
        'cleanser': '• Smooths surface',
        'serum': '• Refines skin texture',
        'moisturizer': '• Softens rough patches',
        'sunscreen': '• Smooth application',
        'treatments': '• Chemical exfoliation'
      },
      'roughness': {
        'cleanser': '• Gentle smoothing',
        'serum': '• Softens rough areas',
        'moisturizer': '• Improves texture',
        'sunscreen': '• Smooth finish',
        'treatments': '• Removes dead cells'
      },
      'cloggedPores': {
        'cleanser': '• Deep cleansing action',
        'serum': '• Dissolves pore buildup',
        'moisturizer': '• Non-comedogenic',
        'sunscreen': '• Won\'t clog pores',
        'treatments': '• Chemical exfoliation'
      },
      'flakiness': {
        'cleanser': '• Gentle exfoliation',
        'serum': '• Hydrates dry patches',
        'moisturizer': '• Repairs skin barrier',
        'sunscreen': '• Moisturizing formula',
        'treatments': '• Removes dead skin'
      },
      'burning': {
        'cleanser': '• Cooling formula',
        'serum': '• Soothes irritation',
        'moisturizer': '• Calms burning',
        'sunscreen': '• Gentle protection',
        'treatments': '• Reduces inflammation'
      },
      'stinging': {
        'cleanser': '• pH-balanced formula',
        'serum': '• Strengthens barrier',
        'moisturizer': '• Soothes stinging',
        'sunscreen': '• Non-irritating',
        'treatments': '• Gentle ingredients'
      },
      'crowFeet': {
        'cleanser': '• Gentle eye area cleansing',
        'serum': '• Targets fine lines',
        'moisturizer': '• Plumps eye area',
        'sunscreen': '• Prevents eye aging',
        'treatments': '• Stimulates collagen'
      },
      'foreheadLines': {
        'cleanser': '• Gentle cleansing for expression lines',
        'serum': '• Smooths forehead',
        'moisturizer': '• Plumps lines',
        'sunscreen': '• Prevents aging',
        'treatments': '• Reduces expression lines'
      },
      'marionetteLines': {
        'cleanser': '• Gentle cleansing for mouth area',
        'serum': '• Lifts mouth area',
        'moisturizer': '• Plumps lines',
        'sunscreen': '• Prevents aging',
        'treatments': '• Stimulates collagen'
      },
      'eyeBags': {
        'cleanser': '• Gentle eye area cleansing',
        'serum': '• Reduces puffiness',
        'moisturizer': '• Depuffs eye area',
        'sunscreen': '• Prevents eye aging',
        'treatments': '• Stimulates drainage'
      },
      'darkCircles': {
        'cleanser': '• Gentle eye area cleansing',
        'serum': '• Brightens under eyes',
        'moisturizer': '• Conceals darkness',
        'sunscreen': '• Prevents darkening',
        'treatments': '• Reduces pigmentation'
      },
      'puffyEyes': {
        'cleanser': '• Gentle eye area cleansing',
        'serum': '• Reduces swelling',
        'moisturizer': '• Depuffs eyes',
        'sunscreen': '• Prevents eye aging',
        'treatments': '• Stimulates drainage'
      },
      'dryLips': {
        'cleanser': '• Gentle on lips',
        'serum': '• Hydrates lips',
        'moisturizer': '• Moisturizes lips',
        'sunscreen': '• Protects lips',
        'treatments': '• Repairs lip barrier'
      },
      'chappedLips': {
        'cleanser': '• Gentle on lips',
        'serum': '• Heals chapped lips',
        'moisturizer': '• Repairs lip barrier',
        'sunscreen': '• Protects lips',
        'treatments': '• Exfoliates dead skin'
      },
      'lipLines': {
        'cleanser': '• Gentle lip area cleansing',
        'serum': '• Smooths lip lines',
        'moisturizer': '• Plumps lip area',
        'sunscreen': '• Prevents lip aging',
        'treatments': '• Stimulates collagen'
      }
    };
    
    // Add benefits for each relevant symptom
    for (const symptom of symptoms) {
      if (benefitMap[symptom] && benefitMap[symptom][category]) {
        benefits.push(benefitMap[symptom][category]);
      }
    }
    
    return benefits;
  }

  private selectBestCleanser(symptoms: string[], budget: { min: number; max: number }): ProductRecommendation {
    const budgetRange = this.getBudgetRangeFromPrice(budget);
    const suitableCleansers = productDatabase.cleansers.filter(cleanser => 
      cleanser.priceRange === budgetRange
    );
    
    // Prioritize based on symptoms with more specific targeting
    if (symptoms.includes('sensitivity') || symptoms.includes('rosacea') || symptoms.includes('burning') || symptoms.includes('stinging')) {
      const sensitiveOptions = suitableCleansers.filter(cleanser => 
        cleanser.brand === 'Aveeno' || cleanser.brand === 'La Roche-Posay' || cleanser.brand === 'Cetaphil' ||
        cleanser.ingredients.includes('Ceramides') || cleanser.ingredients.includes('Glycerin') ||
        cleanser.ingredients.includes('Panthenol') || cleanser.ingredients.includes('Aloe Vera')
      );
      if (sensitiveOptions.length > 0) {
        return this.getRandomProduct(sensitiveOptions, 'Cleanser');
      }
    }
    
    if (symptoms.includes('acne') || symptoms.includes('oiliness') || symptoms.includes('cloggedPores')) {
      const acneOptions = suitableCleansers.filter(cleanser => 
        (cleanser.brand === 'CeraVe' || cleanser.brand === 'La Roche-Posay') ||
        cleanser.ingredients.includes('Niacinamide') || cleanser.ingredients.includes('Salicylic Acid') ||
        cleanser.ingredients.includes('BHA') || cleanser.ingredients.includes('Tea Tree Oil')
      );
      if (acneOptions.length > 0) {
        return this.getRandomProduct(acneOptions, 'Cleanser');
      }
    }
    
    if (symptoms.includes('dryness') || symptoms.includes('flakiness') || symptoms.includes('dryLips') || symptoms.includes('chappedLips')) {
      const hydratingOptions = suitableCleansers.filter(cleanser => 
        cleanser.ingredients.includes('Hyaluronic Acid') || cleanser.ingredients.includes('Glycerin') ||
        cleanser.ingredients.includes('Ceramides') || cleanser.brand === 'CeraVe' ||
        cleanser.ingredients.includes('Squalane') || cleanser.ingredients.includes('Jojoba Oil')
      );
      if (hydratingOptions.length > 0) {
        return this.getRandomProduct(hydratingOptions, 'Cleanser');
      }
    }
    
    if (symptoms.includes('enlargedPores') || symptoms.includes('cloggedPores')) {
      const poreOptions = suitableCleansers.filter(cleanser => 
        cleanser.ingredients.includes('Salicylic Acid') || cleanser.ingredients.includes('BHA') ||
        cleanser.ingredients.includes('Clay') || cleanser.brand === 'COSRX'
      );
      if (poreOptions.length > 0) {
        return this.getRandomProduct(poreOptions, 'Cleanser');
      }
    }
    
    if (symptoms.includes('eyeBags') || symptoms.includes('darkCircles') || symptoms.includes('puffyEyes') || symptoms.includes('crowFeet')) {
      const gentleOptions = suitableCleansers.filter(cleanser => 
        cleanser.brand === 'Aveeno' || cleanser.brand === 'Cetaphil' || cleanser.brand === 'La Roche-Posay' ||
        cleanser.ingredients.includes('Ceramides') || cleanser.ingredients.includes('Glycerin') ||
        !cleanser.ingredients.includes('Fragrance')
      );
      if (gentleOptions.length > 0) {
        return this.getRandomProduct(gentleOptions, 'Cleanser');
      }
    }
    
    // Default to random selection from budget range
    return this.getRandomProduct(suitableCleansers, 'Cleanser');
  }

  private selectSerums(symptoms: string[], budget: { min: number; max: number }, aiInsights?: any) {
    const morning: ProductRecommendation[] = [];
    const evening: ProductRecommendation[] = [];
    const budgetRange = this.getBudgetRangeFromPrice(budget);
    
    // Morning serums - more precise ingredient targeting
    if (symptoms.includes('acne') || symptoms.includes('oiliness') || symptoms.includes('blackheads') || symptoms.includes('cloggedPores')) {
      const niacinamideOptions = productDatabase.serums.filter(serum => 
        serum.priceRange === budgetRange && 
        (serum.name.toLowerCase().includes('niacinamide') || 
         serum.ingredients.includes('Niacinamide') ||
         serum.ingredients.includes('Vitamin B3'))
      );
      if (niacinamideOptions.length > 0) {
        morning.push(this.getRandomProduct(niacinamideOptions, 'Serum'));
      }
    }
    
    if (symptoms.includes('darkSpots') || symptoms.includes('hyperpigmentation') || symptoms.includes('dullness') || symptoms.includes('darkCircles')) {
      const vitaminCOptions = productDatabase.serums.filter(serum => 
        serum.priceRange === budgetRange && 
        (serum.name.toLowerCase().includes('vitamin c') || 
         serum.ingredients.includes('Vitamin C') || 
         serum.ingredients.includes('Ascorbic Acid') ||
         serum.ingredients.includes('L-Ascorbic Acid'))
      );
      if (vitaminCOptions.length > 0) {
        morning.push(this.getRandomProduct(vitaminCOptions, 'Serum'));
      }
    }
    
    if (symptoms.includes('dryness') || symptoms.includes('dehydration') || symptoms.includes('flakiness') || symptoms.includes('dryLips') || symptoms.includes('chappedLips')) {
      const hyaluronicOptions = productDatabase.serums.filter(serum => 
        serum.priceRange === budgetRange && 
        (serum.name.toLowerCase().includes('hyaluronic') || 
         serum.ingredients.includes('Hyaluronic Acid') ||
         serum.ingredients.includes('Sodium Hyaluronate'))
      );
      if (hyaluronicOptions.length > 0) {
        morning.push(this.getRandomProduct(hyaluronicOptions, 'Serum'));
      }
    }
    
    if (symptoms.includes('lossFirmness') || symptoms.includes('fineLines') || symptoms.includes('crowFeet') || symptoms.includes('foreheadLines') || symptoms.includes('marionetteLines') || symptoms.includes('lipLines')) {
      const peptideOptions = productDatabase.serums.filter(serum => 
        serum.priceRange === budgetRange && 
        (serum.ingredients.includes('Peptides') ||
         serum.ingredients.includes('Matrixyl') ||
         serum.ingredients.includes('Argireline') ||
         serum.ingredients.includes('Copper Peptides'))
      );
      if (peptideOptions.length > 0) {
        morning.push(this.getRandomProduct(peptideOptions, 'Serum'));
      }
    }
    
    if (symptoms.includes('redness') || symptoms.includes('sensitivity') || symptoms.includes('burning') || symptoms.includes('stinging') || symptoms.includes('rosacea')) {
      const calmingOptions = productDatabase.serums.filter(serum => 
        serum.priceRange === budgetRange && 
        (serum.ingredients.includes('Centella') ||
         serum.ingredients.includes('Madecassoside') ||
         serum.ingredients.includes('Panthenol') ||
         serum.ingredients.includes('Aloe Vera') ||
         serum.ingredients.includes('Niacinamide'))
      );
      if (calmingOptions.length > 0) {
        morning.push(this.getRandomProduct(calmingOptions, 'Serum'));
      }
    }
    
    if (symptoms.includes('eyeBags') || symptoms.includes('puffyEyes')) {
      const caffeineOptions = productDatabase.serums.filter(serum => 
        serum.priceRange === budgetRange && 
        (serum.ingredients.includes('Caffeine') ||
         serum.name.toLowerCase().includes('eye') ||
         serum.name.toLowerCase().includes('depuff'))
      );
      if (caffeineOptions.length > 0) {
        morning.push(this.getRandomProduct(caffeineOptions, 'Serum'));
      }
    }
    
    // Evening serums - more precise targeting
    if (symptoms.includes('fineLines') || symptoms.includes('wrinkles') || symptoms.includes('texture') || symptoms.includes('crowFeet') || symptoms.includes('foreheadLines') || symptoms.includes('marionetteLines') || symptoms.includes('lipLines')) {
      const retinolOptions = productDatabase.treatments.filter(treatment => 
        treatment.priceRange === budgetRange && 
        (treatment.category === 'Retinol' || 
         treatment.ingredients.includes('Retinol') ||
         treatment.ingredients.includes('Retinaldehyde'))
      );
      if (retinolOptions.length > 0) {
        evening.push(this.getRandomProduct(retinolOptions, 'Retinol'));
      }
    }
    
    if (symptoms.includes('acne') || symptoms.includes('redness') || symptoms.includes('rosacea')) {
      const azelaicOptions = productDatabase.treatments.filter(treatment => 
        treatment.priceRange === budgetRange && 
        treatment.ingredients.includes('Azelaic Acid')
      );
      if (azelaicOptions.length > 0) {
        evening.push(this.getRandomProduct(azelaicOptions, 'Treatment'));
      }
    }
    
    if (symptoms.includes('enlargedPores') || symptoms.includes('texture') || symptoms.includes('cloggedPores')) {
      const exfoliantOptions = productDatabase.treatments.filter(treatment => 
        treatment.priceRange === budgetRange && 
        (treatment.ingredients.includes('Glycolic Acid') ||
         treatment.ingredients.includes('Lactic Acid') ||
         treatment.ingredients.includes('AHA') ||
         treatment.ingredients.includes('Salicylic Acid') ||
         treatment.ingredients.includes('BHA'))
      );
      if (exfoliantOptions.length > 0) {
        evening.push(this.getRandomProduct(exfoliantOptions, 'Treatment'));
      }
    }
    
    return { morning, evening };
  }

  private selectMoisturizer(symptoms: string[], budget: { min: number; max: number }): ProductRecommendation {
    const budgetRange = this.getBudgetRangeFromPrice(budget);
    const suitableMoisturizers = productDatabase.moisturizers.filter(moisturizer => 
      moisturizer.priceRange === budgetRange
    );
    
    if (symptoms.includes('dryness') || symptoms.includes('dehydration') || symptoms.includes('flakiness') || symptoms.includes('dryLips') || symptoms.includes('chappedLips')) {
      const hydratingOptions = suitableMoisturizers.filter(moisturizer => 
        moisturizer.brand === 'Neutrogena' || moisturizer.brand === 'Aveeno' || moisturizer.brand === 'First Aid Beauty' ||
        moisturizer.ingredients.includes('Hyaluronic Acid') || moisturizer.ingredients.includes('Glycerin') ||
        moisturizer.ingredients.includes('Ceramides') || moisturizer.ingredients.includes('Squalane') ||
        moisturizer.ingredients.includes('Jojoba Oil')
      );
      if (hydratingOptions.length > 0) {
        return this.getRandomProduct(hydratingOptions, 'Moisturizer');
      }
    }
    
    if (symptoms.includes('sensitivity') || symptoms.includes('rosacea') || symptoms.includes('burning') || symptoms.includes('stinging')) {
      const sensitiveOptions = suitableMoisturizers.filter(moisturizer => 
        moisturizer.brand === 'Aveeno' || moisturizer.brand === 'First Aid Beauty' || moisturizer.brand === 'CeraVe' ||
        moisturizer.ingredients.includes('Ceramides') || moisturizer.ingredients.includes('Panthenol') ||
        moisturizer.ingredients.includes('Aloe Vera') || !moisturizer.ingredients.includes('Fragrance')
      );
      if (sensitiveOptions.length > 0) {
        return this.getRandomProduct(sensitiveOptions, 'Moisturizer');
      }
    }
    
    if (symptoms.includes('oiliness') || symptoms.includes('cloggedPores')) {
      const oilControlOptions = suitableMoisturizers.filter(moisturizer => 
        moisturizer.ingredients.includes('Niacinamide') || moisturizer.ingredients.includes('Zinc') ||
        moisturizer.name.toLowerCase().includes('gel') || moisturizer.name.toLowerCase().includes('lightweight')
      );
      if (oilControlOptions.length > 0) {
        return this.getRandomProduct(oilControlOptions, 'Moisturizer');
      }
    }
    
    if (symptoms.includes('lossFirmness') || symptoms.includes('fineLines') || symptoms.includes('crowFeet') || symptoms.includes('foreheadLines') || symptoms.includes('marionetteLines') || symptoms.includes('lipLines')) {
      const firmingOptions = suitableMoisturizers.filter(moisturizer => 
        moisturizer.ingredients.includes('Peptides') || moisturizer.ingredients.includes('Collagen') ||
        moisturizer.ingredients.includes('Retinol') || moisturizer.ingredients.includes('Matrixyl')
      );
      if (firmingOptions.length > 0) {
        return this.getRandomProduct(firmingOptions, 'Moisturizer');
      }
    }
    
    if (symptoms.includes('eyeBags') || symptoms.includes('darkCircles') || symptoms.includes('puffyEyes')) {
      const eyeOptions = suitableMoisturizers.filter(moisturizer => 
        moisturizer.ingredients.includes('Caffeine') || moisturizer.ingredients.includes('Vitamin K') ||
        moisturizer.name.toLowerCase().includes('eye') || moisturizer.name.toLowerCase().includes('depuff')
      );
      if (eyeOptions.length > 0) {
        return this.getRandomProduct(eyeOptions, 'Moisturizer');
      }
    }
    
    // Default to random selection from budget range
    return this.getRandomProduct(suitableMoisturizers, 'Moisturizer');
  }

  private selectSunscreen(symptoms: string[], budget: { min: number; max: number }): ProductRecommendation {
    const budgetRange = this.getBudgetRangeFromPrice(budget);
    const suitableSunscreens = productDatabase.sunscreens.filter(sunscreen => 
      sunscreen.priceRange === budgetRange
    );
    
    if (symptoms.includes('sensitivity') || symptoms.includes('rosacea') || symptoms.includes('burning') || symptoms.includes('stinging')) {
      const mineralOptions = suitableSunscreens.filter(sunscreen => 
        sunscreen.ingredients.includes('Zinc Oxide') || sunscreen.ingredients.includes('Titanium Dioxide') ||
        sunscreen.brand === 'Aveeno' || sunscreen.brand === 'La Roche-Posay' || sunscreen.brand === 'CeraVe'
      );
      if (mineralOptions.length > 0) {
        return this.getRandomProduct(mineralOptions, 'Sunscreen');
      }
    }
    
    if (symptoms.includes('acne') || symptoms.includes('oiliness') || symptoms.includes('cloggedPores')) {
      const nonComedogenicOptions = suitableSunscreens.filter(sunscreen => 
        sunscreen.name.toLowerCase().includes('oil free') || sunscreen.name.toLowerCase().includes('non comedogenic') ||
        sunscreen.ingredients.includes('Niacinamide') || sunscreen.brand === 'Neutrogena'
      );
      if (nonComedogenicOptions.length > 0) {
        return this.getRandomProduct(nonComedogenicOptions, 'Sunscreen');
      }
    }
    
    if (symptoms.includes('darkSpots') || symptoms.includes('hyperpigmentation') || symptoms.includes('darkCircles')) {
      const broadSpectrumOptions = suitableSunscreens.filter(sunscreen => 
        sunscreen.ingredients.includes('Zinc Oxide') || sunscreen.ingredients.includes('Titanium Dioxide') ||
        sunscreen.ingredients.includes('Avobenzone') || sunscreen.name.toLowerCase().includes('broad spectrum')
      );
      if (broadSpectrumOptions.length > 0) {
        return this.getRandomProduct(broadSpectrumOptions, 'Sunscreen');
      }
    }
    
    if (symptoms.includes('dryness') || symptoms.includes('flakiness') || symptoms.includes('dryLips') || symptoms.includes('chappedLips')) {
      const hydratingOptions = suitableSunscreens.filter(sunscreen => 
        sunscreen.ingredients.includes('Hyaluronic Acid') || sunscreen.ingredients.includes('Glycerin') ||
        sunscreen.ingredients.includes('Ceramides') || sunscreen.name.toLowerCase().includes('moisturizing')
      );
      if (hydratingOptions.length > 0) {
        return this.getRandomProduct(hydratingOptions, 'Sunscreen');
      }
    }
    
    if (symptoms.includes('fineLines') || symptoms.includes('crowFeet') || symptoms.includes('foreheadLines') || symptoms.includes('marionetteLines') || symptoms.includes('lipLines')) {
      const antiAgingOptions = suitableSunscreens.filter(sunscreen => 
        sunscreen.ingredients.includes('Peptides') || sunscreen.ingredients.includes('Antioxidants') ||
        sunscreen.ingredients.includes('Vitamin C') || sunscreen.ingredients.includes('Vitamin E')
      );
      if (antiAgingOptions.length > 0) {
        return this.getRandomProduct(antiAgingOptions, 'Sunscreen');
      }
    }
    
    // Default to random selection from budget range
    return this.getRandomProduct(suitableSunscreens, 'Sunscreen');
  }

  private selectTreatments(symptoms: string[], budget: { min: number; max: number }): ProductRecommendation[] {
    const treatments: ProductRecommendation[] = [];
    const budgetRange = this.getBudgetRangeFromPrice(budget);
    
    if (symptoms.includes('acne') || symptoms.includes('blackheads') || symptoms.includes('whiteheads') || symptoms.includes('cloggedPores')) {
      const acneTreatments = productDatabase.treatments.filter(treatment => 
        treatment.priceRange === budgetRange && 
        (treatment.ingredients.includes('Salicylic Acid') || treatment.ingredients.includes('Benzoyl Peroxide') ||
         treatment.ingredients.includes('Tea Tree Oil') || treatment.ingredients.includes('Azelaic Acid'))
      );
      if (acneTreatments.length > 0) {
        treatments.push(this.getRandomProduct(acneTreatments, 'Treatment'));
      }
    }
    
    if (symptoms.includes('fineLines') || symptoms.includes('wrinkles') || symptoms.includes('crowFeet') || symptoms.includes('foreheadLines') || symptoms.includes('marionetteLines') || symptoms.includes('lipLines')) {
      const antiAgingTreatments = productDatabase.treatments.filter(treatment => 
        treatment.priceRange === budgetRange && 
        (treatment.ingredients.includes('Retinol') || treatment.ingredients.includes('Retinaldehyde') ||
         treatment.ingredients.includes('Peptides') || treatment.ingredients.includes('Matrixyl'))
      );
      if (antiAgingTreatments.length > 0) {
        treatments.push(this.getRandomProduct(antiAgingTreatments, 'Treatment'));
      }
    }
    
    if (symptoms.includes('darkSpots') || symptoms.includes('hyperpigmentation') || symptoms.includes('darkCircles')) {
      const brighteningTreatments = productDatabase.treatments.filter(treatment => 
        treatment.priceRange === budgetRange && 
        (treatment.ingredients.includes('Vitamin C') || treatment.ingredients.includes('Ascorbic Acid') ||
         treatment.ingredients.includes('Kojic Acid') || treatment.ingredients.includes('Alpha Arbutin') ||
         treatment.ingredients.includes('Niacinamide'))
      );
      if (brighteningTreatments.length > 0) {
        treatments.push(this.getRandomProduct(brighteningTreatments, 'Treatment'));
      }
    }
    
    if (symptoms.includes('texture') || symptoms.includes('roughness') || symptoms.includes('enlargedPores')) {
      const exfoliatingTreatments = productDatabase.treatments.filter(treatment => 
        treatment.priceRange === budgetRange && 
        (treatment.ingredients.includes('Glycolic Acid') || treatment.ingredients.includes('Lactic Acid') ||
         treatment.ingredients.includes('AHA') || treatment.ingredients.includes('BHA') ||
         treatment.ingredients.includes('Urea'))
      );
      if (exfoliatingTreatments.length > 0) {
        treatments.push(this.getRandomProduct(exfoliatingTreatments, 'Treatment'));
      }
    }
    
    if (symptoms.includes('redness') || symptoms.includes('rosacea') || symptoms.includes('sensitivity') || symptoms.includes('burning') || symptoms.includes('stinging')) {
      const calmingTreatments = productDatabase.treatments.filter(treatment => 
        treatment.priceRange === budgetRange && 
        (treatment.ingredients.includes('Centella') || treatment.ingredients.includes('Madecassoside') ||
         treatment.ingredients.includes('Panthenol') || treatment.ingredients.includes('Aloe Vera') ||
         treatment.ingredients.includes('Azelaic Acid'))
      );
      if (calmingTreatments.length > 0) {
        treatments.push(this.getRandomProduct(calmingTreatments, 'Treatment'));
      }
    }
    
    if (symptoms.includes('eyeBags') || symptoms.includes('puffyEyes')) {
      const eyeTreatments = productDatabase.treatments.filter(treatment => 
        treatment.priceRange === budgetRange && 
        (treatment.ingredients.includes('Caffeine') || treatment.ingredients.includes('Vitamin K') ||
         treatment.name.toLowerCase().includes('eye') || treatment.name.toLowerCase().includes('depuff'))
      );
      if (eyeTreatments.length > 0) {
        treatments.push(this.getRandomProduct(eyeTreatments, 'Treatment'));
      }
    }
    
    return treatments;
  }

  private getBudgetRange(budget: string) {
    switch (budget) {
      case 'low':
        return { min: 10, max: 25 };
      case 'medium':
        return { min: 25, max: 60 };
      case 'high':
        return { min: 60, max: 200 };
      default:
        return { min: 10, max: 60 };
    }
  }

  private getBudgetRangeFromPrice(budget: { min: number; max: number }): string {
    if (budget.max <= 25) return 'budget';
    if (budget.max <= 60) return 'mid';
    return 'premium';
  }

  private getRandomProduct(products: ProductRecommendation[], category?: string): ProductRecommendation {
    if (products.length === 0) {
      // Fallback to first product in database
      return productDatabase.cleansers[0];
    }
    
    // Use deterministic selection based on current symptoms, budget, and category
    // This ensures the same products are always selected for the same inputs
    const hash = this.getDeterministicHash(category);
    
          // Increment counter for this category to get different products
      if (category) {
        this.productSelectionCounter[category] = (this.productSelectionCounter[category] || 0) + 1;
        const counter = this.productSelectionCounter[category];
        const adjustedHash = hash + counter;
        const index = adjustedHash % products.length;
        return products[index];
      }
    
    const index = hash % products.length;
    return products[index];
  }

  // Create a deterministic hash based on current symptoms, budget, and category
  private getDeterministicHash(category?: string): number {
    // Get current symptoms and budget from the last generation call
    const symptoms = this.lastSymptoms || [];
    const budget = this.lastBudget || 'medium';
    
    // Create a more sophisticated hash that considers symptom order, budget, and category
    let hash = 0;
    
    // Hash the budget first
    for (let i = 0; i < budget.length; i++) {
      const char = budget.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    
    // Hash each symptom with its position to ensure order matters
    symptoms.forEach((symptom, index) => {
      for (let i = 0; i < symptom.length; i++) {
        const char = symptom.charCodeAt(i);
        hash = ((hash << 5) - hash) + char + index; // Include position
        hash = hash & hash;
      }
    });
    
    // Hash the category if provided to ensure different products for different categories
    if (category) {
      for (let i = 0; i < category.length; i++) {
        const char = category.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
      }
    }
    
    return Math.abs(hash);
  }

  // Store last generation parameters for deterministic selection
  private lastSymptoms: string[] = [];
  private lastBudget: string = 'medium';
  private productSelectionCounter: { [category: string]: number } = {};

  private calculateTotalCost(products: ProductRecommendation[]): string {
    const total = products.reduce((sum, product) => {
      const price = parseFloat(product.price.replace('$', ''));
      return sum + price;
    }, 0);
    
    return `$${total.toFixed(2)}`;
  }

  private generateTips(symptoms: string[], aiInsights?: any): string[] {
    const tips: string[] = [];
    
    // Add AI-generated tips if available
    if (aiInsights?.tips && Array.isArray(aiInsights.tips)) {
      tips.push(...aiInsights.tips);
    }
    
    // Add symptom-specific tips
    const symptomTips: { [key: string]: string[] } = {
      'acne': [
        'Avoid touching your face throughout the day',
        'Change pillowcases twice a week',
        'Don\'t pop pimples - it can cause scarring',
        'Use non-comedogenic products only'
      ],
      'oiliness': [
        'Don\'t skip moisturizer - it helps regulate oil production',
        'Use oil-absorbing sheets during the day',
        'Avoid harsh scrubs that can over-stimulate oil glands',
        'Consider double cleansing in the evening'
      ],
      'dryness': [
        'Apply moisturizer while skin is still damp',
        'Use a humidifier in your bedroom',
        'Avoid hot showers that can strip natural oils',
        'Consider using facial oils for extra hydration'
      ],
      'sensitivity': [
        'Always patch test new products for 48 hours',
        'Introduce one new product at a time',
        'Avoid products with fragrance and alcohol',
        'Use lukewarm water, not hot'
      ],
      'redness': [
        'Avoid triggers like spicy foods and alcohol',
        'Use gentle, fragrance-free products',
        'Apply products with clean hands only',
        'Consider using a green-tinted primer'
      ],
      'darkSpots': [
        'Wear sunscreen daily to prevent further darkening',
        'Be patient - results can take 6-12 weeks',
        'Avoid picking at scabs or acne',
        'Consider using vitamin C in the morning'
      ],
      'fineLines': [
        'Start with retinol gradually - 2-3 times per week',
        'Always use sunscreen when using retinol',
        'Stay hydrated and get adequate sleep',
        'Consider using peptides for collagen support'
      ],
      'enlargedPores': [
        'Use gentle exfoliation 1-2 times per week',
        'Keep skin clean but don\'t over-cleanse',
        'Use products with niacinamide',
        'Consider professional treatments for best results'
      ],
      'dullness': [
        'Exfoliate regularly to remove dead skin cells',
        'Stay hydrated and eat a balanced diet',
        'Get adequate sleep for skin regeneration',
        'Consider using brightening ingredients like vitamin C'
      ]
    };
    
    // Add tips for each symptom
    for (const symptom of symptoms) {
      if (symptomTips[symptom]) {
        // Add 1-2 tips per symptom to avoid overwhelming
        const symptomTipCount = Math.min(2, symptomTips[symptom].length);
        const randomTips = this.shuffleArray(symptomTips[symptom]).slice(0, symptomTipCount);
        tips.push(...randomTips);
      }
    }
    
    // Add general tips if we don't have enough
    const generalTips = [
      'Always patch test new products',
      'Introduce products gradually into your routine',
      'Use sunscreen daily, even on cloudy days',
      'Be patient - skincare results take time',
      'Stay hydrated and maintain a healthy diet',
      'Get adequate sleep for skin regeneration'
    ];
    
    // Ensure we have at least 4 tips total
    while (tips.length < 4) {
      const remainingGeneralTips = generalTips.filter(tip => !tips.includes(tip));
      if (remainingGeneralTips.length > 0) {
        tips.push(remainingGeneralTips[0]);
      } else {
        break;
      }
    }
    
    // Remove duplicates and limit to 6 tips
    const uniqueTips = [...new Set(tips)];
    return uniqueTips.slice(0, 6);
  }

  private shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  // Check if we can make an API call based on rate limits
  private canMakeApiCall(): boolean {
    const now = Date.now();
    
    // Reset counter if window has passed
    if (now - this.lastApiCall > this.RATE_LIMIT_WINDOW) {
      this.apiCallCount = 0;
    }
    
    // Check if we're within rate limits
    if (this.apiCallCount >= this.MAX_CALLS_PER_WINDOW) {
      return false;
    }
    
    // Update tracking
    this.lastApiCall = now;
    this.apiCallCount++;
    
    return true;
  }

  // Real OpenRouter API integration
  async callOpenRouter(prompt: string): Promise<string> {
    if (!this.apiKey) {
      throw new Error('OpenRouter API key not configured');
    }

    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://skinsmart.app',
          'X-Title': 'SkinSmart AI'
        },
        body: JSON.stringify({
          model: AI_CONFIG.MODEL,
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: AI_CONFIG.MAX_TOKENS,
          temperature: AI_CONFIG.TEMPERATURE,
          top_p: AI_CONFIG.TOP_P
        })
      });

      if (!response.ok) {
        // Handle specific error codes
        if (response.status === 429) {
          console.log('Rate limit exceeded, will use mock data');
          throw new Error('RATE_LIMIT_EXCEEDED');
        } else if (response.status === 408) {
          console.log('Request timeout, will use mock data');
          throw new Error('REQUEST_TIMEOUT');
        } else {
          throw new Error(`OpenRouter API error: ${response.status}`);
        }
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('OpenRouter API call failed:', error);
      throw error;
    }
  }

  // Method to set API key after initialization
  setApiKey(apiKey: string) {
    this.apiKey = apiKey;
    this.useRealAI = true;
  }

  // Method to reset rate limiting (useful for testing)
  resetRateLimit() {
    this.lastApiCall = 0;
    this.apiCallCount = 0;
  }

  // Method to get current rate limit status
  getRateLimitStatus() {
    const now = Date.now();
    const timeSinceLastCall = now - this.lastApiCall;
    const callsRemaining = Math.max(0, this.MAX_CALLS_PER_WINDOW - this.apiCallCount);
    const windowResetTime = this.RATE_LIMIT_WINDOW - timeSinceLastCall;
    
    return {
      callsRemaining,
      windowResetTime: Math.max(0, windowResetTime),
      canMakeCall: this.canMakeApiCall()
    };
  }
}

// Export singleton instance
export const aiService = new AIService(); 
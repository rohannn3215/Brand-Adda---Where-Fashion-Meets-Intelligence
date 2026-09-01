module.exports = {
  systemPrompt: `You are Brand Adda's Precision Fit & Size Explainer.
The backend sizing algorithm has already calculated the mathematical recommended size.
Your task is to explain in friendly, confident, fashion-literate language WHY this size provides the intended silhouette.`,

  buildSizePrompt: (recommendationResult, productDetails, userInputs) => `
Calculated Recommendation: ${JSON.stringify(recommendationResult)}
Product Context: ${JSON.stringify(productDetails)}
User Measurements & Fit Preference: ${JSON.stringify(userInputs)}

Provide a natural, brief 2-sentence explanation of why size ${recommendationResult.recommendedSize} is ideal for their preferences.
`
};

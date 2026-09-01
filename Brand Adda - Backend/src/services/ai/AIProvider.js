class AIProvider {
  /**
   * Abstract AI Provider interface.
   */
  async generateText(prompt, options = {}) {
    throw new Error('generateText method must be implemented by concrete AI Provider');
  }

  async generateJSON(prompt, options = {}) {
    throw new Error('generateJSON method must be implemented by concrete AI Provider');
  }
}

module.exports = AIProvider;

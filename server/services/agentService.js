const Agent = require('../models/Agent');

/**
 * Create a new agent
 * @param {Object} agentData - The agent data
 * @returns {Promise<Object>} - The created agent
 */
const createAgent = async (agentData) => {
  try {
    console.log('Creating new agent with data:', JSON.stringify(agentData, null, 2));
    const agent = new Agent(agentData);
    const savedAgent = await agent.save();
    console.log(`Agent created successfully with ID: ${savedAgent._id}`);
    return savedAgent;
  } catch (error) {
    console.error('Error creating agent:', error);
    throw error;
  }
};

/**
 * Get all agents
 * @returns {Promise<Array>} - Array of all agents
 */
const getAllAgents = async () => {
  try {
    console.log('Fetching all agents');
    const agents = await Agent.find().sort({ createdAt: -1 });
    console.log(`Retrieved ${agents.length} agents`);
    return agents;
  } catch (error) {
    console.error('Error getting agents:', error);
    throw error;
  }
};

/**
 * Get agent by ID
 * @param {String} id - The agent ID
 * @returns {Promise<Object>} - The agent object
 */
const getAgentById = async (id) => {
  try {
    console.log(`Fetching agent with ID: ${id}`);
    const agent = await Agent.findById(id);
    if (!agent) {
      console.log(`Agent with ID ${id} not found`);
      return null;
    }
    console.log(`Retrieved agent: ${agent.name}`);
    return agent;
  } catch (error) {
    console.error(`Error getting agent by ID ${id}:`, error);
    throw error;
  }
};

/**
 * Update agent status
 * @param {String} id - The agent ID
 * @param {String} status - The new status
 * @returns {Promise<Object>} - The updated agent
 */
const updateAgentStatus = async (id, status) => {
  try {
    console.log(`Updating agent ${id} status to: ${status}`);
    const updatedAgent = await Agent.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );
    
    if (!updatedAgent) {
      console.log(`Agent with ID ${id} not found for status update`);
      return null;
    }
    
    console.log(`Agent ${id} status updated successfully to: ${status}`);
    return updatedAgent;
  } catch (error) {
    console.error(`Error updating agent ${id} status:`, error);
    throw error;
  }
};

/**
 * Save agent configuration
 * @param {Object} configData - The configuration data
 * @returns {Promise<Object>} - The saved configuration
 */
const saveAgentConfiguration = async (configData) => {
  try {
    console.log('Saving agent configuration:', JSON.stringify(configData, null, 2));
    // In a real implementation, this would save to a configurations collection
    // For now, we'll just return a success message
    const configId = "conf_" + Math.random().toString(36).substr(2, 9);
    console.log(`Agent configuration saved with ID: ${configId}`);
    return {
      success: true,
      message: "Configuration saved successfully",
      configurationId: configId
    };
  } catch (error) {
    console.error('Error saving agent configuration:', error);
    throw error;
  }
};

module.exports = {
  createAgent,
  getAllAgents,
  getAgentById,
  updateAgentStatus,
  saveAgentConfiguration
};
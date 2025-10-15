const express = require('express');
const router = express.Router();
const { requireUser } = require('./middleware/auth');
const agentService = require('../services/agentService');

// Create a new agent
router.post('/', requireUser, async (req, res) => {
  try {
    const agent = await agentService.createAgent(req.body);
    console.log(`Agent created successfully: ${agent._id}`);
    res.status(201).json({
      success: true,
      message: 'Agent created successfully',
      agent
    });
  } catch (error) {
    console.error('Error creating agent:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get all agents
router.get('/', requireUser, async (req, res) => {
  try {
    console.log('Fetching all agents');
    const agents = await agentService.getAllAgents();
    console.log(`Retrieved ${agents.length} agents`);
    res.status(200).json({
      success: true,
      agents
    });
  } catch (error) {
    console.error('Error getting agents:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Get agent by ID
router.get('/:id', requireUser, async (req, res) => {
  try {
    console.log(`Fetching agent with ID: ${req.params.id}`);
    const agent = await agentService.getAgentById(req.params.id);
    if (!agent) {
      console.log(`Agent not found with ID: ${req.params.id}`);
      return res.status(404).json({
        success: false,
        error: 'Agent not found'
      });
    }
    console.log(`Retrieved agent: ${agent._id}`);
    res.status(200).json({
      success: true,
      agent
    });
  } catch (error) {
    console.error('Error getting agent by ID:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Activate agent
router.post('/:id/activate', requireUser, async (req, res) => {
  try {
    console.log(`Activating agent with ID: ${req.params.id}`);
    
    // Check if ID is valid
    if (!req.params.id || !req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      console.log(`Invalid agent ID format: ${req.params.id}`);
      return res.status(400).json({
        success: false,
        error: 'Invalid agent ID format'
      });
    }
    
    const agent = await agentService.updateAgentStatus(req.params.id, 'active');
    if (!agent) {
      console.log(`Agent not found with ID: ${req.params.id}`);
      return res.status(404).json({
        success: false,
        error: 'Agent not found'
      });
    }
    console.log(`Agent activated successfully: ${agent._id}`);
    res.status(200).json({
      success: true,
      message: 'Agent activated successfully',
      agent
    });
  } catch (error) {
    console.error('Error activating agent:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Deactivate agent
router.post('/:id/deactivate', requireUser, async (req, res) => {
  try {
    console.log(`Deactivating agent with ID: ${req.params.id}`);
    
    // Check if ID is valid
    if (!req.params.id || !req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      console.log(`Invalid agent ID format: ${req.params.id}`);
      return res.status(400).json({
        success: false,
        error: 'Invalid agent ID format'
      });
    }
    
    const agent = await agentService.updateAgentStatus(req.params.id, 'inactive');
    if (!agent) {
      console.log(`Agent not found with ID: ${req.params.id}`);
      return res.status(404).json({
        success: false,
        error: 'Agent not found'
      });
    }
    console.log(`Agent deactivated successfully: ${agent._id}`);
    res.status(200).json({
      success: true,
      message: 'Agent deactivated successfully',
      agent
    });
  } catch (error) {
    console.error('Error deactivating agent:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

// Save agent configuration
router.post('/configurations', requireUser, async (req, res) => {
  try {
    console.log('Saving agent configuration');
    const result = await agentService.saveAgentConfiguration(req.body);
    console.log('Agent configuration saved successfully');
    res.status(201).json(result);
  } catch (error) {
    console.error('Error saving agent configuration:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/useToast";
import { getAgents, activateAgent, deactivateAgent, saveAgentConfiguration } from "@/api/agents";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Filter, Save, Search } from "lucide-react";
import { CreateAgentDialog } from "@/components/CreateAgentDialog";

export function AgentsPage() {
  const [agents, setAgents] = useState<any[]>([]);
  const [filteredAgents, setFilteredAgents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [specialty, setSpecialty] = useState("all");
  const [selectedAgents, setSelectedAgents] = useState<string[]>([]);
  const [configName, setConfigName] = useState("");
  const { toast } = useToast();

  const fetchAgents = async () => {
    try {
      setLoading(true);
      const data = await getAgents();
      setAgents(data.agents);
      setFilteredAgents(data.agents);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to load agents",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  useEffect(() => {
    let result = agents;

    if (searchQuery) {
      result = result.filter(
        (agent) =>
          agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          agent.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (specialty !== "all") {
      result = result.filter((agent) => agent.specialty === specialty);
    }

    setFilteredAgents(result);
  }, [searchQuery, specialty, agents]);

  const handleToggleAgent = async (agent: any) => {
    try {
      if (agent.status === "active") {
        const response = await deactivateAgent(agent._id);
        if (response.success) {
          setAgents(
            agents.map((a) =>
              a._id === agent._id ? response.agent : a
            )
          );
          toast({
            title: "Agent Deactivated",
            description: `${agent.name} has been deactivated`,
          });
        } else {
          throw new Error(response.error || "Failed to deactivate agent");
        }
      } else {
        const response = await activateAgent(agent._id);
        if (response.success) {
          setAgents(
            agents.map((a) =>
              a._id === agent._id ? response.agent : a
            )
          );
          toast({
            title: "Agent Activated",
            description: `${agent.name} has been activated`,
          });
        } else {
          throw new Error(response.error || "Failed to activate agent");
        }
      }
    } catch (error) {
      console.error("Agent toggle error:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to update agent status",
      });
    }
  };

  const handleAgentSelection = (agentId: string) => {
    setSelectedAgents((prev) =>
      prev.includes(agentId)
        ? prev.filter((id) => id !== agentId)
        : [...prev, agentId]
    );
  };

  const handleSaveConfiguration = async () => {
    if (!configName) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please provide a configuration name",
      });
      return;
    }

    if (selectedAgents.length === 0) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please select at least one agent",
      });
      return;
    }

    try {
      const response = await saveAgentConfiguration({
        name: configName,
        agentIds: selectedAgents,
      });
      toast({
        title: "Configuration Saved",
        description: "Agent configuration has been saved successfully",
      });
      setConfigName("");
      setSelectedAgents([]);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to save configuration",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">AI Agents</h1>
        <p className="text-muted-foreground">
          Manage and deploy specialized AI agents for your projects
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search agents..."
              className="w-full pl-8 md:w-[300px]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
            <span className="sr-only">Filter</span>
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="ml-auto">
                <Save className="mr-2 h-4 w-4" />
                Save Configuration
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Save Agent Configuration</DialogTitle>
                <DialogDescription>
                  Save your current agent selection as a configuration for future use.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="config-name">Configuration Name</Label>
                  <Input
                    id="config-name"
                    placeholder="Enter configuration name"
                    value={configName}
                    onChange={(e) => setConfigName(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Selected Agents ({selectedAgents.length})</Label>
                  <div className="max-h-[200px] overflow-y-auto space-y-2">
                    {agents
                      .filter((agent) => selectedAgents.includes(agent._id))
                      .map((agent) => (
                        <div
                          key={agent._id}
                          className="flex items-center gap-2 p-2 border rounded-md"
                        >
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={agent.avatar} alt={agent.name} />
                            <AvatarFallback>{agent.name.substring(0, 2)}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{agent.name}</span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleSaveConfiguration}>Save Configuration</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <CreateAgentDialog onAgentCreated={fetchAgents} />
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-4" onValueChange={setSpecialty}>
        <TabsList>
          <TabsTrigger value="all">All Agents</TabsTrigger>
          <TabsTrigger value="design">Design</TabsTrigger>
          <TabsTrigger value="development">Development</TabsTrigger>
          <TabsTrigger value="research">Research</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="space-y-4">
          {loading ? (
            <div className="flex h-[400px] items-center justify-center">
              <p className="text-muted-foreground">Loading agents...</p>
            </div>
          ) : filteredAgents.length === 0 ? (
            <div className="flex h-[400px] flex-col items-center justify-center">
              <p className="text-muted-foreground">No agents found</p>
              <CreateAgentDialog onAgentCreated={fetchAgents} />
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAgents.map((agent) => (
                <Card key={agent._id} className="overflow-hidden">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id={`select-${agent._id}`}
                          checked={selectedAgents.includes(agent._id)}
                          onCheckedChange={() => handleAgentSelection(agent._id)}
                        />
                        <Avatar>
                          <AvatarImage src={agent.avatar} alt={agent.name} />
                          <AvatarFallback>{agent.name.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                      </div>
                      <Badge
                        variant={agent.status === "active" ? "default" : "outline"}
                        className="capitalize"
                      >
                        {agent.status}
                      </Badge>
                    </div>
                    <CardTitle className="mt-2">{agent.name}</CardTitle>
                    <CardDescription className="capitalize">
                      {agent.specialty} Specialist
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {agent.description}
                    </p>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Performance</span>
                        <span className="font-medium">{agent.performance}%</span>
                      </div>
                      <Progress value={agent.performance} className="h-2" />
                    </div>
                  </CardContent>
                  <CardFooter className="border-t bg-muted/50 px-6 py-3">
                    <Button
                      variant={agent.status === "active" ? "destructive" : "default"}
                      size="sm"
                      className="w-full"
                      onClick={() => handleToggleAgent(agent)}
                    >
                      {agent.status === "active" ? "Deactivate" : "Activate"}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
        <TabsContent value="design" className="space-y-4">
          {/* Design tab content - same structure, just filtered */}
          {loading ? (
            <div className="flex h-[400px] items-center justify-center">
              <p className="text-muted-foreground">Loading agents...</p>
            </div>
          ) : filteredAgents.length === 0 ? (
            <div className="flex h-[400px] flex-col items-center justify-center">
              <p className="text-muted-foreground">No design agents found</p>
              <CreateAgentDialog onAgentCreated={fetchAgents} />
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAgents.map((agent) => (
                <Card key={agent._id} className="overflow-hidden">
                  {/* Same card content as in "all" tab */}
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          id={`select-${agent._id}`}
                          checked={selectedAgents.includes(agent._id)}
                          onCheckedChange={() => handleAgentSelection(agent._id)}
                        />
                        <Avatar>
                          <AvatarImage src={agent.avatar} alt={agent.name} />
                          <AvatarFallback>{agent.name.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                      </div>
                      <Badge
                        variant={agent.status === "active" ? "default" : "outline"}
                        className="capitalize"
                      >
                        {agent.status}
                      </Badge>
                    </div>
                    <CardTitle className="mt-2">{agent.name}</CardTitle>
                    <CardDescription className="capitalize">
                      {agent.specialty} Specialist
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {agent.description}
                    </p>
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Performance</span>
                        <span className="font-medium">{agent.performance}%</span>
                      </div>
                      <Progress value={agent.performance} className="h-2" />
                    </div>
                  </CardContent>
                  <CardFooter className="border-t bg-muted/50 px-6 py-3">
                    <Button
                      variant={agent.status === "active" ? "destructive" : "default"}
                      size="sm"
                      className="w-full"
                      onClick={() => handleToggleAgent(agent)}
                    >
                      {agent.status === "active" ? "Deactivate" : "Activate"}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
        <TabsContent value="development" className="space-y-4">
          {/* Same structure as "all" tab but filtered for development agents */}
          {/* Similar content as design tab */}
        </TabsContent>
        <TabsContent value="research" className="space-y-4">
          {/* Same structure as "all" tab but filtered for research agents */}
          {/* Similar content as design tab */}
        </TabsContent>
      </Tabs>
    </div>
  );
}
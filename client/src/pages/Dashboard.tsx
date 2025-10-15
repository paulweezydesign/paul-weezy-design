import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getAgents } from "@/api/agents";
import { getProjects } from "@/api/projects";
import { getTrendingTopics } from "@/api/knowledge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Activity, ArrowRight, Brain, Code, FileText, Palette, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/useToast";
import { useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Dashboard() {
  const [agents, setAgents] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [trendingTopics, setTrendingTopics] = useState<any[]>([]);
  const [loading, setLoading] = useState({
    agents: true,
    projects: true,
    trending: true,
  });
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const agentsData = await getAgents();
        setAgents(agentsData.agents);
        setLoading((prev) => ({ ...prev, agents: false }));
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to load agents data",
        });
        setLoading((prev) => ({ ...prev, agents: false }));
      }

      try {
        const projectsData = await getProjects();
        setProjects(projectsData.projects);
        setLoading((prev) => ({ ...prev, projects: false }));
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to load projects data",
        });
        setLoading((prev) => ({ ...prev, projects: false }));
      }

      try {
        const trendingData = await getTrendingTopics();
        setTrendingTopics(trendingData.topics);
        setLoading((prev) => ({ ...prev, trending: false }));
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to load trending topics",
        });
        setLoading((prev) => ({ ...prev, trending: false }));
      }
    };

    fetchData();
  }, [toast]);

  const projectsByType = [
    { name: "Design", value: projects.filter((p) => p.type === "design").length },
    { name: "Development", value: projects.filter((p) => p.type === "development").length },
    { name: "Research", value: projects.filter((p) => p.type === "research").length },
  ];

  const COLORS = ["#6366f1", "#22c55e", "#ef4444"];

  const agentsBySpecialty = [
    { name: "Design", count: agents.filter((a) => a.specialty === "design").length },
    { name: "Development", count: agents.filter((a) => a.specialty === "development").length },
    { name: "Research", count: agents.filter((a) => a.specialty === "research").length },
  ];

  const serviceCards = [
    {
      title: "AI Agents",
      description: "Manage and deploy specialized AI agents",
      icon: <Users className="h-5 w-5" />,
      href: "/agents",
      color: "bg-blue-100 dark:bg-blue-900",
      textColor: "text-blue-600 dark:text-blue-300",
    },
    {
      title: "Research Hub",
      description: "Access comprehensive research and documentation",
      icon: <Brain className="h-5 w-5" />,
      href: "/research",
      color: "bg-red-100 dark:bg-red-900",
      textColor: "text-red-600 dark:text-red-300",
    },
    {
      title: "Design Studio",
      description: "Create and refine design concepts",
      icon: <Palette className="h-5 w-5" />,
      href: "/design",
      color: "bg-purple-100 dark:bg-purple-900",
      textColor: "text-purple-600 dark:text-purple-300",
    },
    {
      title: "Development",
      description: "Build and deploy software solutions",
      icon: <Code className="h-5 w-5" />,
      href: "/development",
      color: "bg-green-100 dark:bg-green-900",
      textColor: "text-green-600 dark:text-green-300",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to your AI-powered agency dashboard
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {serviceCards.map((card) => (
          <Card key={card.title} className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
              <div className={`${card.color} p-2 rounded-md ${card.textColor}`}>
                {card.icon}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">{card.description}</p>
              <Button
                variant="ghost"
                className="mt-4 p-0 h-auto font-normal text-xs"
                onClick={() => navigate(card.href)}
              >
                View Details
                <ArrowRight className="ml-1 h-3 w-3" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Active Projects</CardTitle>
                <CardDescription>Distribution by project type</CardDescription>
              </CardHeader>
              <CardContent className="h-[200px]">
                {loading.projects ? (
                  <div className="flex h-full items-center justify-center">
                    <p className="text-sm text-muted-foreground">Loading...</p>
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={projectsByType}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        fill="#8884d8"
                        paddingAngle={5}
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {projectsByType.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>AI Agents</CardTitle>
                <CardDescription>Distribution by specialty</CardDescription>
              </CardHeader>
              <CardContent className="h-[200px]">
                {loading.agents ? (
                  <div className="flex h-full items-center justify-center">
                    <p className="text-sm text-muted-foreground">Loading...</p>
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={agentsBySpecialty}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#6366f1" />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Trending Topics</CardTitle>
                <CardDescription>Industry trends and insights</CardDescription>
              </CardHeader>
              <CardContent>
                {loading.trending ? (
                  <div className="flex h-[200px] items-center justify-center">
                    <p className="text-sm text-muted-foreground">Loading...</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {trendingTopics.slice(0, 4).map((topic) => (
                      <div key={topic.name} className="flex items-center">
                        <div className="mr-2 h-2 w-2 rounded-full bg-primary" />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{topic.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {topic.articles} articles
                          </p>
                        </div>
                        <div className="flex items-center text-xs text-green-500">
                          <Activity className="mr-1 h-3 w-3" />
                          +{topic.growth}%
                        </div>
                      </div>
                    ))}
                    <Button
                      variant="ghost"
                      className="w-full mt-2"
                      onClick={() => navigate("/knowledge")}
                    >
                      View All Topics
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Projects</CardTitle>
                <CardDescription>Latest project activities</CardDescription>
              </CardHeader>
              <CardContent>
                {loading.projects ? (
                  <div className="flex h-[200px] items-center justify-center">
                    <p className="text-sm text-muted-foreground">Loading...</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {projects.slice(0, 3).map((project) => (
                      <div key={project._id} className="flex items-center">
                        <div className="mr-4">
                          {project.type === "design" ? (
                            <div className="rounded-md bg-purple-100 p-2 dark:bg-purple-900">
                              <Palette className="h-4 w-4 text-purple-600 dark:text-purple-300" />
                            </div>
                          ) : project.type === "development" ? (
                            <div className="rounded-md bg-green-100 p-2 dark:bg-green-900">
                              <Code className="h-4 w-4 text-green-600 dark:text-green-300" />
                            </div>
                          ) : (
                            <div className="rounded-md bg-red-100 p-2 dark:bg-red-900">
                              <FileText className="h-4 w-4 text-red-600 dark:text-red-300" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{project.name}</p>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <span className="capitalize">{project.status}</span>
                            <span className="mx-1">•</span>
                            <span>{project.progress}% complete</span>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="ml-auto"
                          onClick={() => navigate(`/projects/${project._id}`)}
                        >
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => navigate("/projects")}
                    >
                      View All Projects
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Active AI Agents</CardTitle>
                <CardDescription>Currently active agents</CardDescription>
              </CardHeader>
              <CardContent>
                {loading.agents ? (
                  <div className="flex h-[200px] items-center justify-center">
                    <p className="text-sm text-muted-foreground">Loading...</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {agents
                      .filter((agent) => agent.status === "active")
                      .slice(0, 3)
                      .map((agent) => (
                        <div key={agent._id} className="flex items-center">
                          <Avatar className="h-9 w-9 mr-4">
                            <AvatarImage src={agent.avatar} alt={agent.name} />
                            <AvatarFallback>
                              {agent.name.substring(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <p className="text-sm font-medium">{agent.name}</p>
                            <p className="text-xs capitalize text-muted-foreground">
                              {agent.specialty}
                            </p>
                          </div>
                          <div className="flex items-center">
                            <div className="h-2 w-2 rounded-full bg-green-500 mr-2" />
                            <span className="text-xs">Active</span>
                          </div>
                        </div>
                      ))}
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => navigate("/agents")}
                    >
                      Manage Agents
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Analytics</CardTitle>
              <CardDescription>Project completion rates and efficiency metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      { name: "Jan", design: 30, development: 45, research: 25 },
                      { name: "Feb", design: 35, development: 50, research: 30 },
                      { name: "Mar", design: 40, development: 55, research: 35 },
                      { name: "Apr", design: 45, development: 60, research: 40 },
                      { name: "May", design: 50, development: 65, research: 45 },
                      { name: "Jun", design: 55, development: 70, research: 50 },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="design" fill="#6366f1" name="Design" />
                    <Bar dataKey="development" fill="#22c55e" name="Development" />
                    <Bar dataKey="research" fill="#ef4444" name="Research" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Reports</CardTitle>
              <CardDescription>Performance and activity summaries</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    name: "June 2023 Performance Report",
                    date: "July 1, 2023",
                    size: "2.4 MB",
                  },
                  {
                    name: "May 2023 Performance Report",
                    date: "June 1, 2023",
                    size: "2.2 MB",
                  },
                  {
                    name: "April 2023 Performance Report",
                    date: "May 1, 2023",
                    size: "2.1 MB",
                  },
                ].map((report) => (
                  <div
                    key={report.name}
                    className="flex items-center justify-between border-b pb-4"
                  >
                    <div className="flex items-center">
                      <div className="mr-4 rounded-md bg-blue-100 p-2 dark:bg-blue-900">
                        <FileText className="h-4 w-4 text-blue-600 dark:text-blue-300" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{report.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Generated on {report.date}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {report.size}
                      </span>
                      <Button variant="ghost" size="icon">
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2 } from "lucide-react";
import Link from "next/link";
import type { WorkspaceMember } from "@prisma/client";

export default async function WorkspaceSettingsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const user = await db.user.findUnique({
    where: { id: session.user.id },
    include: { workspaces: true },
  });

  if (!user || user.workspaces.length === 0) redirect("/login");

  const workspace = user.workspaces[0];
  const isTeamPlan = user.plan === "TEAM";

  const members = await db.workspaceMember.findMany({
    where: { workspaceId: workspace.id },
  });

  return (
    <div className="flex flex-col gap-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Workspace Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your workspace details and members.</p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Workspace Details</CardTitle>
            <CardDescription>
              Update your workspace name and slug.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Workspace Name</Label>
              <Input id="name" defaultValue={workspace.name} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="slug">Workspace Slug</Label>
              <Input id="slug" defaultValue={workspace.slug} />
            </div>
            <Button>Save Changes</Button>
          </CardContent>
        </Card>

        {isTeamPlan ? (
          <Card>
            <CardHeader>
              <CardTitle>Workspace Members</CardTitle>
              <CardDescription>
                Invite others to collaborate in your workspace ({members.length}/5).
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <form className="flex items-end gap-4" action={async (formData) => {
                "use server";
                // Implementation in API route
              }}>
                <div className="grid gap-2 flex-1">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" name="email" type="email" placeholder="colleague@example.com" required />
                </div>
                <Button type="submit">Invite Member</Button>
              </form>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/10">
                  <div className="flex flex-col">
                    <span className="font-medium">{user.name} (You)</span>
                    <span className="text-sm text-muted-foreground">{user.email}</span>
                  </div>
                  <Badge>OWNER</Badge>
                </div>
                
                {members.map((member: WorkspaceMember) => (
                  <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex flex-col">
                      <span className="font-medium">{member.email}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="secondary">{member.role}</Badge>
                      <Button variant="ghost" size="icon" className="text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle>Team Collaboration</CardTitle>
              <CardDescription>
                Upgrade to the Team plan to invite up to 5 members to your workspace.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href="/billing">Upgrade to Team</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

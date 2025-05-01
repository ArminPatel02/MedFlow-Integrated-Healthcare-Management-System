
export const PlaceholderDashboard = ({ role }: { role: string }) => (
  <div className="p-8 text-center">
    <h1 className="text-2xl font-bold mb-4">{role} Dashboard</h1>
    <p className="text-muted-foreground">
      The dashboard for this role is under development.
    </p>
  </div>
);

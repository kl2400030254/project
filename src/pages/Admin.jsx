import RoleDashboard from "../components/RoleDashboard";

export default function Admin() {
  return (
    <RoleDashboard
      title="Admin"
      actions={[
        "Manage platform settings",
        "Manage user roles",
        "Manage course content",
      ]}
    />
  );
}

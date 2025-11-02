import RoleDashboard from "../components/RoleDashboard";

export default function Creator() {
  return (
    <RoleDashboard
      title="Content Creator"
      actions={[
        "Develop course materials",
        "Update content",
        "Ensure educational quality",
      ]}
    />
  );
}

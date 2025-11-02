import RoleDashboard from "../components/RoleDashboard";

export default function Instructor() {
  return (
    <RoleDashboard
      title="Instructor"
      actions={[
        "Create and manage courses",
        "Grade assignments",
        "Interact with students",
      ]}
    />
  );
}

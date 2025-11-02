import RoleDashboard from "../components/RoleDashboard";

export default function Student() {
  return (
    <RoleDashboard
      title="Student"
      actions={[
        "Enroll in courses",
        "Submit assignments",
        "Track progress",
      ]}
    />
  );
}

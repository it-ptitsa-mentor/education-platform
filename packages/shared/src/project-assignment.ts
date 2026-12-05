/** Keep roadmap re-exports from reintroducing retired Classroom invitations. */
export const projectAssignmentUrl = (label: string, originalUrl: string): string => {
  if (new URL(originalUrl).hostname !== "classroom.github.com") return originalUrl;
  const query = new URLSearchParams({ template: "assignment.yml", title: label, assignment: label });
  return `https://github.com/it-ptitsa-mentor/assignment-signup/issues/new?${query}`;
};

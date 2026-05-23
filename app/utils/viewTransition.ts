export const getBlogTitleTransitionName = (path: string) =>
  `blog-title-${path.split("/").filter(Boolean).join("-")}`;

export const getProjectTitleTransitionName = (path: string) =>
  `project-title-${path.split("/").filter(Boolean).join("-")}`;

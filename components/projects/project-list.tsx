import Section from "@/components/section";
import TextLink from "@/components/text-link";
import {
    groupProjects,
    projectHref,
    type Project,
    type ProjectCategory
} from "@/lib/projects/catalog";

interface ProjectListProps {
    projects: readonly Project[];
    categories: readonly ProjectCategory[];
}

const ProjectList = ({ projects, categories }: ProjectListProps) => (
    <>
        {groupProjects(projects, categories).map(group => (
            <Section key={group.category} title={group.heading}>
                <ul>
                    {group.projects.map(project => {
                        const href = projectHref(project);

                        return (
                            <li
                                key={project.slug}
                                className="border-b border-border py-4 first:pt-0 last:border-b-0 last:pb-0"
                            >
                                <h3 className="font-medium">
                                    {href ? (
                                        <TextLink href={href}>
                                            {project.title}
                                        </TextLink>
                                    ) : (
                                        project.title
                                    )}
                                </h3>
                                <p className="mt-1 max-w-prose text-muted-foreground">
                                    {project.summary}
                                </p>
                                {project.stack.length > 0 && (
                                    <p className="data mt-2 text-sm">
                                        <span className="sr-only">
                                            Built with:{" "}
                                        </span>
                                        {project.stack.join(", ")}
                                    </p>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </Section>
        ))}
    </>
);

export default ProjectList;

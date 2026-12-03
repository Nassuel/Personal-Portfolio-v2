import { PageTitle } from "@/components/headings";
import Layout from "@/components/layouts/article";
import ProjectList from "@/components/projects/project-list";
import { projects } from "@/lib/projects/data";

const PersonalProjects = () => (
    <Layout title="Personal projects">
        <PageTitle>Personal projects</PageTitle>
        <ProjectList
            projects={projects}
            categories={["academic", "personal"]}
        />
    </Layout>
);

export default PersonalProjects;

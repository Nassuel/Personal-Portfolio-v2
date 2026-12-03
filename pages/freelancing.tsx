import { PageTitle } from "@/components/headings";
import Layout from "@/components/layouts/article";
import ProjectList from "@/components/projects/project-list";
import { projects } from "@/lib/projects/data";

const Freelancing = () => (
    <Layout title="Freelancing">
        <PageTitle>Freelancing</PageTitle>
        <ProjectList projects={projects} categories={["freelance"]} />
    </Layout>
);

export default Freelancing;

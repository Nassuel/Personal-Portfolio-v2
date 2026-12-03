import { PageTitle } from "@/components/headings";
import Layout from "@/components/layouts/article";
import ToolList from "@/components/tools/tool-list";
import { tools } from "@/lib/tools/data";

const Tools = () => (
    <Layout title="Tools">
        <PageTitle>Tools</PageTitle>
        <ToolList tools={tools} />
    </Layout>
);

export default Tools;

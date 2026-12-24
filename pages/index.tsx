import CarFigure from "@/components/home/car-figure";
import SocialList from "@/components/home/social-list";
import TimelineList from "@/components/home/timeline-list";
import Layout from "@/components/layouts/article";
import Section from "@/components/section";
import ToolList from "@/components/tools/tool-list";
import { roles } from "@/lib/home/roles";
import { socialLinks } from "@/lib/home/socials";
import { bioEntries, volunteeringEntries } from "@/lib/home/timeline";
import { tools } from "@/lib/tools/data";

const Home = () => (
    <Layout>
        <header className="max-w-2xl">
            <h1 className="text-[clamp(2.25rem,7vw,3.75rem)] leading-none font-semibold tracking-tight">
                Nassuel Valera Cuevas
            </h1>
            <p className="mt-3 text-lg text-muted-foreground">
                {roles.join(", ")}
            </p>
            <p className="mt-5 text-lg">
                Technology Asset Systems Manager at Smartsheet and freelance
                software engineer since 2023. Electrical engineering degree from
                Seattle University, 2019.
            </p>
        </header>

        <CarFigure />

        <Section title="Work and education">
            <TimelineList entries={bioEntries} />
        </Section>
        <Section title="Volunteering">
            <TimelineList entries={volunteeringEntries} />
        </Section>
        <Section title="Tools">
            <ToolList tools={tools} />
        </Section>
        <Section title="Contact">
            <SocialList links={socialLinks} />
        </Section>
    </Layout>
);

export default Home;

import { PageTitle } from "@/components/headings";
import Layout from "@/components/layouts/article";
import Section from "@/components/section";
import TextLink from "@/components/text-link";
import { TimelineEntry } from "@/components/timeline";
import {
    aboutMe,
    certificationData,
    educationData,
    experiencesData
} from "@/lib/data";

const About = () => (
    <Layout title="About">
        <PageTitle>About</PageTitle>
        <p className="mb-8 max-w-prose">{aboutMe.paragraph1}</p>

        <Section title="Work experience">
            {experiencesData.map(data => (
                <TimelineEntry
                    key={`${data.title}-${data.date}`}
                    period={data.date}
                >
                    <p className="font-medium">
                        {data.title} at{" "}
                        <TextLink href={`https://${data.link}`}>
                            {data.company}
                        </TextLink>
                    </p>
                    {data.description && (
                        <p className="mt-1 max-w-prose text-muted-foreground">
                            {data.description}
                        </p>
                    )}
                </TimelineEntry>
            ))}
        </Section>

        <Section title="Education">
            {educationData.map(data => (
                <TimelineEntry
                    key={`${data.school}-${data.degreeType}`}
                    period={`${data.startDate} - ${data.endDate}`}
                >
                    {data.degreeType} in {data.major}
                    {data.minor !== "" && `. Minor in ${data.minor}`} at{" "}
                    <TextLink href={`https://${data.schoolLink}`}>
                        {data.school}
                    </TextLink>
                </TimelineEntry>
            ))}
        </Section>

        <Section title="Certifications">
            <ul>
                {certificationData.map(({ link, name }) => (
                    <li
                        key={name}
                        className="border-b border-border py-2.5 first:pt-0 last:border-b-0"
                    >
                        <TextLink href={`https://${link}`}>{name}</TextLink>
                    </li>
                ))}
            </ul>
        </Section>
    </Layout>
);

export default About;

import { PageTitle } from "@/components/headings";
import TextLink from "@/components/text-link";

const NotFound = () => (
    <div>
        <PageTitle>Page not found</PageTitle>
        <p>
            Nothing lives at this address. Go back to the{" "}
            <TextLink href="/">home page</TextLink>.
        </p>
    </div>
);

export default NotFound;

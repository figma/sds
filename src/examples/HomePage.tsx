import { Footer, Header, TestimonialCard } from "compositions";
import { useMediaQuery } from "hooks";
import { placeholder } from "images";
import { Flex, FlexItem, Section } from "layout";
import {
  Button,
  ButtonGroup,
  TextContentHeading,
  TextContentTitle,
} from "primitives";
import { navigate } from "./navigation";

const TESTIMONIALS = [
  { heading: "“Setup took minutes, not days.”", name: "Alex Rivera", username: "alexr" },
  { heading: "“The best checkout flow we've shipped.”", name: "Sam Okafor", username: "samo" },
  { heading: "“Our whole team switched over.”", name: "Jordan Lee", username: "jlee" },
  { heading: "“Support answered in under an hour.”", name: "Priya Nair", username: "priyan" },
  { heading: "“Finally, a shop that feels fast.”", name: "Chris Meyer", username: "cmeyer" },
  { heading: "“Everything just works.”", name: "Taylor Brooks", username: "tbrooks" },
];

export function HomePage() {
  const { isMobile } = useMediaQuery();
  return (
    <>
      <Header />
      <Section padding={isMobile ? "800" : "1600"} variant="subtle">
        <Flex
          container
          alignPrimary="center"
          alignSecondary="center"
          direction="column"
          gap="600"
        >
          <TextContentTitle
            align="center"
            title="Find what you love"
            subtitle="Browse the latest products, curated for you."
          />
          <ButtonGroup align="justify">
            <Button variant="neutral" onPress={() => {}}>
              Learn more
            </Button>
            {/* Figma prototype: On click -> Navigate to "Examples/Shop" */}
            <Button variant="primary" onPress={() => navigate("/shop")}>
              Shop now
            </Button>
          </ButtonGroup>
        </Flex>
      </Section>
      <Section variant="image" src={placeholder} padding="4000" />
      <Section padding={isMobile ? "600" : "1200"}>
        <Flex container gap="1200" direction="column" alignSecondary="stretch">
          <TextContentHeading
            heading="What customers say"
            subheading="Real feedback from people who shop with us"
          />
          <FlexItem>
            <Flex wrap type="third" gap="1200">
              {TESTIMONIALS.map((testimonial) => (
                <TestimonialCard
                  key={testimonial.username}
                  src={placeholder}
                  initials={testimonial.name.charAt(0)}
                  {...testimonial}
                />
              ))}
            </Flex>
          </FlexItem>
        </Flex>
      </Section>
      <Footer />
    </>
  );
}

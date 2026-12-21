import { Footer, Header, ReviewCard } from "compositions";
import { useMediaQuery } from "hooks";
import { placeholder } from "images";
import { Flex, FlexItem, Section } from "layout";
import {
  Accordion,
  AccordionItem,
  Button,
  Form,
  Image,
  Input,
  SelectField,
  SelectItem,
  Tag,
  Text,
  TextContentHeading,
  TextHeading,
  TextPrice,
} from "primitives";
import { useState } from "react";

const REVIEWS = [
  { title: "Worth every penny", body: "Sturdy, comfortable, and arrived early.", name: "Alex Rivera", date: "Dec 2, 2026" },
  { title: "Great value", body: "Looks even better in person.", name: "Sam Okafor", date: "Nov 21, 2026" },
  { title: "Would buy again", body: "Easy setup and solid quality.", name: "Jordan Lee", date: "Nov 9, 2026" },
];

export function ProductDetailPage() {
  const { isMobile } = useMediaQuery();
  const flexGap = isMobile ? "600" : "1200";
  const [subscribed, setSubscribed] = useState(false);

  return (
    <>
      <Header />
      <Section padding={isMobile ? "600" : "1600"}>
        <Flex container type="half" wrap gap={flexGap}>
          <Image
            src={placeholder}
            alt="Product photo"
            size="large"
            aspectRatio="4-3"
          />
          <FlexItem size="half">
            <Flex direction="column" gap="600" alignSecondary="stretch">
              <TextHeading>Ergonomic Office Chair</TextHeading>
              <FlexItem>
                <Flex direction="column" gap="200">
                  <Tag variant="secondary" scheme="positive">
                    In stock
                  </Tag>
                  <TextPrice currency="$" price="50" />
                </Flex>
              </FlexItem>
              <Text>
                Adjustable lumbar support and a breathable mesh back for
                all-day comfort.
              </Text>
              <FlexItem>
                <Flex wrap type="half" gap="200">
                  <SelectField
                    label="Color"
                    defaultSelectedKey="Black"
                    placeholder="Select color..."
                  >
                    <SelectItem id="Black">Black</SelectItem>
                    <SelectItem id="Gray">Gray</SelectItem>
                    <SelectItem id="Blue">Blue</SelectItem>
                  </SelectField>
                  <SelectField
                    label="Quantity"
                    defaultSelectedKey="1"
                    placeholder="Select quantity..."
                  >
                    <SelectItem id="1">1</SelectItem>
                    <SelectItem id="2">2</SelectItem>
                    <SelectItem id="3">3</SelectItem>
                  </SelectField>
                </Flex>
              </FlexItem>
              <Button variant="primary" onPress={() => {}}>
                Add to cart
              </Button>
              <Accordion defaultExpandedKeys={["details"]}>
                <AccordionItem id="details" title="Product details">
                  Adjustable height and tilt, breathable mesh backrest, 360°
                  swivel base, and easy assembly.
                </AccordionItem>
              </Accordion>
            </Flex>
          </FlexItem>
        </Flex>
      </Section>
      <Section padding={isMobile ? "600" : "1200"}>
        <Flex container gap="1200" direction="column" alignSecondary="stretch">
          <TextHeading>Latest reviews</TextHeading>
          <FlexItem>
            <Flex wrap type="third" gap="1200">
              {REVIEWS.map((review) => (
                <ReviewCard
                  key={review.name}
                  stars={5}
                  src={placeholder}
                  {...review}
                />
              ))}
            </Flex>
          </FlexItem>
        </Flex>
      </Section>
      <Section padding={isMobile ? "800" : "1600"}>
        <Flex
          container
          wrap
          gap="1200"
          direction="column"
          alignPrimary="center"
          alignSecondary="center"
          type="third"
        >
          <TextContentHeading
            align="center"
            heading="Follow the latest trends"
            subheading={
              subscribed ? "Thanks for subscribing!" : "With our daily newsletter"
            }
          />
          {!subscribed && (
            <Form
              singleLine
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
            >
              <Input
                aria-label="Email address"
                type="email"
                required
                placeholder="you@example.com"
              />
              <Button type="submit" variant="primary">
                Submit
              </Button>
            </Form>
          )}
        </Flex>
      </Section>
      <Footer />
    </>
  );
}

import {
  Card,
  Footer,
  Header,
  ProductInfoCard,
  ProductInfoCardSkeleton,
  productToProductInfoCardProps,
} from "compositions";
import { useProducts } from "data";
import { useMediaQuery } from "hooks";
import { IconCheck } from "icons";
import { Flex, FlexItem, Section } from "layout";
import {
  CheckboxField,
  CheckboxGroup,
  Search,
  SliderField,
  Tag,
  TagToggle,
  TagToggleGroup,
  TagToggleList,
  Text,
} from "primitives";
import { useMemo, useState } from "react";
import { navigate } from "./navigation";

const SORT_OPTIONS = ["New", "Price ascending", "Price descending", "Rating"];
const RATING_OPTIONS = [
  { value: "4", label: "4 stars and up" },
  { value: "4.5", label: "4.5 stars and up" },
];
const INITIAL_KEYWORDS = ["fitness", "bluetooth", "kitchen"];

function productCountLabel(count: number) {
  return `${count} ${count === 1 ? "product" : "products"}`;
}

export function ShopResults() {
  const { isMobile, isTablet } = useMediaQuery();
  const { products, isLoading } = useProducts();

  const [searchTerm, setSearchTerm] = useState("");
  const [sort, setSort] = useState("New");
  const [keywords, setKeywords] = useState(INITIAL_KEYWORDS);
  const [categories, setCategories] = useState<string[] | null>(null);
  const [priceRange, setPriceRange] = useState<number[] | null>(null);
  const [minRating, setMinRating] = useState<string[]>([]);
  const [availability, setAvailability] = useState<string[]>([]);

  const allCategories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))).sort(),
    [products],
  );
  const priceBounds = useMemo(() => {
    const prices = products.map((p) => p.price);
    return prices.length
      ? [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))]
      : [0, 100];
  }, [products]);

  const selectedCategories = categories ?? allCategories;
  const selectedPrice = priceRange ?? priceBounds;

  const visibleProducts = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const ratingFloor = minRating.length
      ? Math.max(...minRating.map(Number))
      : 0;
    const result = products.filter((p) => {
      if (
        keywords.length &&
        !p.tags?.some((tag) => keywords.includes(tag.toLowerCase()))
      )
        return false;
      if (!selectedCategories.includes(p.category)) return false;
      if (p.price < selectedPrice[0] || p.price > selectedPrice[1])
        return false;
      if (p.rating < ratingFloor) return false;
      if (availability.includes("in-stock") && !p.inStock) return false;
      if (
        term &&
        !`${p.name} ${p.description}`.toLowerCase().includes(term)
      )
        return false;
      return true;
    });
    if (sort === "Price ascending") result.sort((a, b) => a.price - b.price);
    if (sort === "Price descending") result.sort((a, b) => b.price - a.price);
    if (sort === "Rating") result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [
    products,
    keywords,
    selectedCategories,
    selectedPrice,
    minRating,
    availability,
    searchTerm,
    sort,
  ]);

  return (
    <Section padding={isMobile ? "600" : "1600"}>
      <Flex container wrap type="quarter" gap="1200">
        <FlexItem size="minor">
          <Card variant="stroke" padding="600">
            <Flex direction="column" gap="600" alignSecondary="stretch">
              {keywords.length > 0 && (
                <Flex direction="column" gap="200" alignSecondary="start">
                  <Text>Keywords</Text>
                  <Flex wrap gap="100">
                    {keywords.map((keyword) => (
                      <Tag
                        key={keyword}
                        variant="secondary"
                        scheme="neutral"
                        onRemove={() =>
                          setKeywords((prev) =>
                            prev.filter((k) => k !== keyword),
                          )
                        }
                      >
                        {keyword}
                      </Tag>
                    ))}
                  </Flex>
                </Flex>
              )}
              <CheckboxGroup
                label="Category"
                value={selectedCategories}
                onChange={setCategories}
              >
                {allCategories.map((category) => (
                  <CheckboxField
                    key={category}
                    value={category}
                    label={category}
                    description={productCountLabel(
                      products.filter((p) => p.category === category).length,
                    )}
                  />
                ))}
              </CheckboxGroup>
              <SliderField
                label="Price"
                showOutput
                minValue={priceBounds[0]}
                maxValue={priceBounds[1]}
                value={selectedPrice}
                onChange={(value) =>
                  setPriceRange(Array.isArray(value) ? value : [value])
                }
                thumbLabels={["Minimum price", "Maximum price"]}
                formatOptions={{
                  style: "currency",
                  currency: "USD",
                  maximumFractionDigits: 0,
                }}
              />
              <CheckboxGroup
                label="Rating"
                value={minRating}
                onChange={setMinRating}
              >
                {RATING_OPTIONS.map((option) => (
                  <CheckboxField
                    key={option.value}
                    value={option.value}
                    label={option.label}
                  />
                ))}
              </CheckboxGroup>
              <CheckboxGroup
                label="Availability"
                value={availability}
                onChange={setAvailability}
              >
                <CheckboxField value="in-stock" label="In stock only" />
              </CheckboxGroup>
            </Flex>
          </Card>
        </FlexItem>
        <FlexItem size="major">
          <Flex direction="column" gap="1200" alignSecondary="stretch">
            <Flex type="auto" alignPrimary="space-between" wrap gap="600">
              <Search
                placeholder="Search"
                value={searchTerm}
                onInput={(e) => setSearchTerm(e.currentTarget.value)}
              />
              <TagToggleGroup
                aria-label="Sort by"
                selectionMode="single"
                disallowEmptySelection
                selectedKeys={[sort]}
                onSelectionChange={(keys) => {
                  const [first] = Array.from(keys);
                  if (first) setSort(String(first));
                }}
              >
                <TagToggleList>
                  {SORT_OPTIONS.map((option) => (
                    <TagToggle
                      key={option}
                      id={option}
                      iconStart={sort === option ? <IconCheck /> : undefined}
                    >
                      {option}
                    </TagToggle>
                  ))}
                </TagToggleList>
              </TagToggleGroup>
            </Flex>
            <Flex type="third" wrap gap="600">
              {isLoading ? (
                Array.from({ length: 6 }, (_, i) => (
                  <ProductInfoCardSkeleton key={i} />
                ))
              ) : visibleProducts.length ? (
                visibleProducts.map((product, index) => (
                  <FlexItem
                    key={product.id}
                    size={isTablet ? "half" : "minor"}
                  >
                    <ProductInfoCard
                      {...productToProductInfoCardProps(product)}
                      // Figma prototype: first Product Info Card, On click ->
                      // product detail page.
                      interactionProps={
                        index === 0
                          ? {
                              "aria-label": `View ${product.name}`,
                              onPress: () => navigate("/product"),
                            }
                          : undefined
                      }
                    />
                  </FlexItem>
                ))
              ) : (
                <Text>No products match your filters.</Text>
              )}
            </Flex>
          </Flex>
        </FlexItem>
      </Flex>
    </Section>
  );
}

export function Shop() {
  return (
    <>
      <Header />
      <ShopResults />
      <Footer />
    </>
  );
}

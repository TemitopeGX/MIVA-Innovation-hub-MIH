// Stock photos from Unsplash, standing in until the Hub has its own.
const photo = (id: string) => (width: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`;

export const images = {
  builder: photo("1675250719891-37d4747c9e3d"),
  pair: photo("1645620766046-b129a9c5f658"),
  group: photo("1655720348590-c739c860beed"),
  focus: photo("1620829813573-7c9e1877706f"),
  classroom: photo("1716654718430-c7f54c3125c8"),
  writing: photo("1620831468075-db24ca183258"),
  banner: photo("1655720348590-c739c860beed"),
  desk: photo("1541178735493-479c1a27ed24"),
};

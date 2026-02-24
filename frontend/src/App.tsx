import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Heart } from 'lucide-react';

interface FillingItem {
  name: string;
  description: string;
}

interface CoatingItem {
  name: string;
  description: string;
}

const fillings: FillingItem[] = [
  {
    name: 'Chocolate',
    description: 'Rich dark or milk chocolate filling is commonly found in Swiss gipfeli, offering a sweet and indulgent treat perfect for breakfast or dessert.'
  },
  {
    name: 'Almond Paste',
    description: 'A smooth, sweet almond-based filling (marzipan) that adds a nutty richness and is often paired with a dusting of powdered sugar on top.'
  },
  {
    name: 'Apricot Jam',
    description: 'Fruity apricot preserves provide a tangy-sweet contrast to the buttery pastry, making it a popular choice in Swiss bakeries.'
  },
  {
    name: 'Vanilla Cream',
    description: 'Light and silky vanilla custard or pastry cream filling offers a delicate sweetness that complements the flaky layers beautifully.'
  },
  {
    name: 'Ham & Cheese',
    description: 'A savory option featuring Swiss cheese and quality ham, often enjoyed as a hearty breakfast or lunch item throughout Switzerland.'
  },
  {
    name: 'Hazelnut Spread',
    description: 'Creamy chocolate-hazelnut spread creates a decadent filling that appeals to both children and adults alike.'
  }
];

const coatings: CoatingItem[] = [
  {
    name: 'Plain Butter Glaze',
    description: 'A simple brush of melted butter gives the gipfeli a golden sheen and enhances the rich, buttery flavor of the pastry.'
  },
  {
    name: 'Egg Wash',
    description: 'Beaten egg brushed on before baking creates the signature glossy, deep golden-brown finish that makes gipfeli so visually appealing.'
  },
  {
    name: 'Sugar Glaze',
    description: 'A light sugar syrup or icing drizzled over the baked pastry adds sweetness and a subtle shine to the finished product.'
  },
  {
    name: 'Powdered Sugar',
    description: 'A generous dusting of fine powdered sugar is often applied to sweet gipfeli, especially those with almond or fruit fillings.'
  },
  {
    name: 'Sliced Almonds',
    description: 'Toasted almond slices sprinkled on top before baking add a delightful crunch and nutty flavor to complement sweet fillings.'
  },
  {
    name: 'Chocolate Drizzle',
    description: 'Melted chocolate artfully drizzled over cooled gipfeli creates an elegant finish and extra layer of indulgence.'
  }
];

function App() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            green bread
          </h1>
          <p className="text-muted-foreground mt-2 text-sm md:text-base">
            Exploring the delicious world of Swiss gipfeli
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 md:py-12">
        {/* Hero Section */}
        <section className="mb-12 md:mb-16">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-lg mb-8">
            <img
              src="/assets/generated/gipfeli-hero.dim_1600x900.png"
              alt="Assortment of Swiss gipfeli on parchment"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              What is a Gipfeli?
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              In Switzerland, the beloved croissant is affectionately known as a <span className="font-semibold text-foreground">gipfeli</span>. 
              These flaky, buttery pastries are a staple of Swiss breakfast culture and come in countless variations. 
              From sweet chocolate-filled treats to savory ham and cheese options, gipfeli offer something for every palate. 
              Let's explore the most popular fillings and coatings that make these pastries so irresistible.
            </p>
          </div>
        </section>

        <Separator className="my-12 md:my-16" />

        {/* Fillings Section */}
        <section className="mb-12 md:mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Popular Fillings
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              The heart of any gipfeli lies in its filling. Here are some of the most beloved options found in Swiss bakeries.
            </p>
            <div className="flex justify-center mb-8">
              <img
                src="/assets/generated/gipfeli-fillings-icons.dim_1024x256.png"
                alt="Gipfeli fillings illustration"
                className="max-w-full h-auto rounded-lg shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fillings.map((filling) => (
              <Card key={filling.name} className="hover:shadow-md transition-shadow duration-200">
                <CardHeader>
                  <CardTitle className="text-xl">{filling.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {filling.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <Separator className="my-12 md:my-16" />

        {/* Coatings Section */}
        <section className="mb-12 md:mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Coatings & Toppings
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              The finishing touches make all the difference. These coatings and toppings add visual appeal and extra flavor.
            </p>
            <div className="flex justify-center mb-8">
              <img
                src="/assets/generated/gipfeli-coatings-icons.dim_1024x256.png"
                alt="Gipfeli coatings illustration"
                className="max-w-full h-auto rounded-lg shadow-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coatings.map((coating) => (
              <Card key={coating.name} className="hover:shadow-md transition-shadow duration-200">
                <CardHeader>
                  <CardTitle className="text-xl">{coating.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {coating.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p className="flex items-center justify-center gap-2 flex-wrap">
              © 2026. Built with <Heart className="w-4 h-4 text-accent fill-accent" /> using{' '}
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:text-accent transition-colors underline underline-offset-4"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

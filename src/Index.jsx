import Hero from "./Components/Hero/Hero";
import Categories from "./Components/Categories/Categories";

function Index() {
  return (
    <div className="space-y-12 pb-20">
      <Hero />
      <div className="container mx-auto px-4">
        <Categories />
      </div>
    </div>
  );
}

export default Index;

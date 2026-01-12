import products from "../data/products";
import BootstrapButton from "./BootstrapButton";
import EazyButton from "./EazyButton";
import PageHeading from "./PageHeading";
import ProductListings from "./ProductListings";


export default function Home() {
  // const isActive = Math.random()>0.5;
  

    return(
         <>

      {/* <h1 className={`my-heading ${ isActive ? "primary-color" : "secondary-color"}`}>Demo of Global CSS Scope from Home</h1> */}
      {/* <EazyButton $primary >Go to Home</EazyButton> */}
    <div className="home-container">
{/* <button className="btn btn-primary">Home</button>    
 */}

         <div className="container col-6">
<BootstrapButton type="primary" text="submit" />
<BootstrapButton type="secondary" text="submit" />
<BootstrapButton type="success" text="submit" />
<BootstrapButton type="danger" text="submit" />
         </div>

<div className="d-grid gap-2 col-8 mx-auto my-4">
  

         <div className="alert alert-primary" role="alert">
  A simple primary alert—check it out!
</div>
<div class="alert alert-secondary" role="alert">
  A simple secondary alert—check it out!
</div>
<div className="alert alert-success" role="alert">
  A simple success alert—check it out!
</div>
<div className="alert alert-danger" role="alert">
  A simple danger alert—check it out!
</div>
<div className="alert alert-warning" role="alert">
  A simple warning alert—check it out!
</div>
<div class="alert alert-info" role="alert">
  A simple info alert—check it out!
</div>
<div className="alert alert-light" role="alert">
  A simple light alert—check it out!
</div>
<div class="alert alert-dark" role="alert">
  A simple dark alert—check it out!
</div>

</div>

      <PageHeading title="Explore Eazy Stickers!">
        Add a touch of creativity to your space with our wide range of fun and
        unique stickers. Perfect for any occasion!
      </PageHeading>
      <ProductListings products={products} />
    </div>
    </>
  );
}

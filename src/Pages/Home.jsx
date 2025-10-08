import '../App.css';

const Home = () => {
return (
<div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active pic-item1">
      <h1>farm-fresh flowers right on time</h1>
      <p>celebrate life with same day delivery</p>
      <button>order now</button>
      <img src="./img/bg1-removebg-preview.png" className="d-block w-50 pic-img1" alt="Slide 1" />
    </div>
    <div className="carousel-item pic-item">
      <h1>A birthday to remember</h1>
      <p>curated blooms for unforgettable celebrations</p>
      <button>order now</button>
      <img src="./img/bg2-removebg-preview.png" className="d-block w-50 pic-img" alt="Slide 2" />
    </div>
    <div className="carousel-item pic-item">
      <h1>business concierge</h1>
      <p>customized corporate gifts and seamless bulk orders</p>
      <button>order now</button>
      <img src="./img/bg4-removebg-preview.png" className="d-block w-50 pic-img" alt="Slide 3" />
    </div>
  </div>

  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls"
    data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>

  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls"
    data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>

  <div>
    <h1 className="text-uppercase text-center" style={{marginTop:'5%'}}>Flowers by Types</h1>
    <p className="text-center fs-5">Discover the Everlasting Elegance of Flowers</p>
    <div className="type">
      <div>
        <img src="https://imgcdn.floweraura.com/rose_18.jpg?tr=w-193,dpr-1.5,q-70" alt=""
          style={{borderRadius:'15px'}} />
        <p className="text-center fs-5 fw-semibold mt-1">Roses</p>
      </div>
      <div>
        <img src="https://imgcdn.floweraura.com/lilies_20.jpg?tr=w-193,dpr-1.5,q-70" alt=""
          style={{borderRadius:'15px'}} />
        <p className="text-center fs-5 fw-semibold mt-1">Lilies</p>
      </div>
      <div>
        <img src="https://imgcdn.floweraura.com/orchid_12.jpg?tr=w-193,dpr-1.5,q-70" alt=""
          style={{borderRadius:'15px'}} />
        <p className="text-center fs-5 fw-semibold mt-1">Orchids</p>
      </div>
      <div>
        <img src="https://imgcdn.floweraura.com/carnations_19.jpg?tr=w-193,dpr-1.5,q-70" alt=""
          style={{borderRadius:'15px'}} />
        <p className="text-center fs-5 fw-semibold mt-1">Carnations</p>
      </div>
      <div>
        <img src="https://imgcdn.floweraura.com/gerberas_9.jpg?tr=w-193,dpr-1.5,q-70" alt=""
          style={{borderRadius:'15px'}} />
        <p className="text-center fs-5 fw-semibold mt-1">Gerberas</p>
      </div>
      <div>
        <img src="https://imgcdn.floweraura.com/hydrangea-flower_0.jpg?tr=w-193,dpr-1.5,q-70" alt=""
          style={{borderRadius:'15px'}} />
        <p className="text-center fs-5 fw-semibold mt-1">Hydrangea</p>
      </div>
    </div>
  </div>

  <div>
    <div className='cont'>
      <div className='cont1'>
        <img
          src="https://bloomthis.co/cdn/shop/files/bloomthis-home-usp-01-flowers-gifts-for-all-occasions.jpg?v=1759237725&width=1000"
          alt="" />
      </div>
      <div className='cont2'>
        <h2>Flowers & gifts for all occasions</h2>
        <p>No matter what the occasion is, from birthdays to anniversaries, or to express your love and friendship,
          you’ll be able to find what you need to create special moments with the people you care about. From condolence
          flowers to grand opening flower stands — shop our collections, or speak to us for custom floral designs. If
          you’re buying flowers , we have gifts and bouquets for every occasion and major celebration. Our seasoned
          floral designers create flower arrangements that are designed to show off the best flowers of the season. No
          matter which bouquet you decide to buy, you’ll be receiving a premium selection of flowers arranged to
          complement each other perfectly.</p>
      </div>

    </div>
  </div>

  <div>
    <h1 className="text-uppercase text-center" style={{marginTop:'5%'}}>our bestsellers</h1>
    <div className="hand">
      <div className='hand1'>
        <img src="https://imgcdn.floweraura.com/happy-sunflower-bouquet-9824930fl-A_0.jpg?tr=w-315,dpr-1.5" alt="" />
        <h5>Happy Sunflower Bouquet</h5>
        <p>₹1595 <span className='fw-bold text-warning ms-1'>12% OFF</span></p>
        <p className='star'>★★★★☆</p>
        <button className="btn btn-dark mt-auto ">Add to Cart</button>
      </div>
      <div className='hand1'>
        <img src="https://imgcdn.floweraura.com/pastel-symphony-in-blooms-9737470fl-A.jpg?tr=w-315,dpr-1.5" alt="" />
        <h5>Pastel Symphony In Blooms</h5>
        <p>₹1895 <span className='fw-bold text-warning ms-1'>12% OFF</span></p>
        <p className='star'>★★★★☆</p>
        <button className="btn btn-dark mt-auto ">Add to Cart</button>
      </div>
      <div className='hand1'>
        <img src="https://imgcdn.floweraura.com/9893590fl-1.jpg?tr=w-315,dpr-1.5" alt="" />
        <h5>Radiant Eternal Embrace</h5>
        <p>₹1145 <span className='fw-bold text-warning ms-1'>8% OFF</span></p>
        <p className='star'>★★★★☆</p>
        <button className="btn btn-dark mt-auto ">Add to Cart</button>
      </div>
      <div className='hand1'>
        <img src="https://imgcdn.floweraura.com/orchids-fish-bowl-9837100co-A_0_0.jpg?tr=w-315,dpr-1.5" alt="" />
        <h5 style={{marginLeft:'25%'}}>Orchids Fish Bowl</h5>
        <p>₹1295 <span className='fw-bold text-warning ms-1'>19% OFF</span></p>
        <p className='star'>★★★★☆</p>
        <button className="btn btn-dark mt-auto ">Add to Cart</button>
      </div>
      <div className='hand1'>
        <img src="https://api.floraindia.com/upload/6tVnLSXoi91751101365856.jpeg" alt="" />
        <h5 style={{marginLeft:'25%'}}>Dazzling Bouquet</h5>
        <p>₹3190 <span className='fw-bold text-warning ms-1'>7% OFF</span></p>
        <p className='star'>★★★★☆</p>
        <button className="btn btn-dark mt-auto ">Add to Cart</button>
      </div>
      <div className='hand1'>
        <img src="https://imgcdn.floweraura.com/fiercely-feminine-roses-9759740fl-B.jpg?tr=w-315,dpr-1.5" alt="" />
        <h5>Fiercely Feminine Roses</h5>
        <p>₹1545 <span className='fw-bold text-warning ms-1'>9% OFF</span></p>
        <p className='star'>★★★★☆</p>
        <button className="btn btn-dark mt-auto ">Add to Cart</button>
      </div>
    </div>


  </div>

  <div>
    <h1 className="text-uppercase text-center" style={{marginTop:'5%'}}>Just For You</h1>
    <div className="just">
      <div className="text-center">
        <img
          src="https://img.teleflora.com/images/o_0/l_flowers:TEV70-7A,pg_6/w_162,h_202,cs_no_cmyk,c_pad,g_south/f_auto,q_auto:eco,e_sharpen:200/flowers/TEV70-7A/Teleflora'sPlayfullyYoursBouquet"
          alt="" />
        <p>$49.99 <br />
          <span style={{color:'crimson'}}>Buy Now</span>
        </p>
        <h6>Playfully Yours Bouquet</h6>
      </div>
      <div className="text-center">
        <img
          src="https://img.teleflora.com/images/o_0/l_flowers:T101-1A,pg_6/w_162,h_202,cs_no_cmyk,c_pad,g_south/f_auto,q_auto:eco,e_sharpen:200/flowers/T101-1A/Teleflora'sPeacefulZenGarden"
          alt="" />
        <p>$59.99 <br />
          <span style={{color:'crimson'}}>Buy Now</span>
        </p>
        <h6>Peaceful Zen Garden</h6>
      </div>
      <div className="text-center">
        <img
          src="https://img.teleflora.com/images/o_0/l_flowers:TEV73-7A,pg_6/w_162,h_202,cs_no_cmyk,c_pad,g_south/f_auto,q_auto:eco,e_sharpen:200/flowers/TEV73-7A/Teleflora'sWhimsicalWondersBouquet"
          alt="" />
        <p>$59.99 <br />
          <span style={{color:'crimson'}}>Buy Now</span>
        </p>
        <h6>Whimsical Wonders Bouquet</h6>
      </div>
      <div className="text-center">
        <img
          src="https://img.teleflora.com/images/o_0/l_flowers:TEV64-1A,pg_6/w_162,h_202,cs_no_cmyk,c_pad,g_south/f_auto,q_auto:eco,e_sharpen:200/flowers/TEV64-1A/Teleflora'sUpsyDaisyBouquet"
          alt="" />
        <p>$39.99 <br />
          <span style={{color:'crimson'}}>Buy Now</span>
        </p>
        <h6>Upsy Daisy Bouquet</h6>
      </div>
      <div className="text-center">
        <img
          src="https://img.teleflora.com/images/o_0/l_flowers:T11Z105A,pg_6/w_162,h_202,cs_no_cmyk,c_pad,g_south/f_auto,q_auto:eco,e_sharpen:200/flowers/T11Z105A/DaisyDaydreams"
          alt="" />
        <p>$34.99 <br />
          <span style={{color:'crimson'}}>Buy Now</span>
        </p>
        <h6>Daisy Daydreams</h6>
      </div>

    </div>
  </div>

  <div>
    <h1 className="text-uppercase text-center" style={{marginTop:'7%'}}>What We Do</h1>
    <div className='what'>
      <div className='what1'>
        <img src="https://aristoflorist.com/cdn/shop/files/Frame_1000002355.svg?v=1714119020&width=200" alt="" />
        <h5>Growing</h5>
        <p>Small Gathering, Parties Ornamental Fresh Cut Flowers.
          Corporate Gatherings, Bouquets & All Fresh Cut Flowers Need.</p>
      </div>
      <div className='what1'>
        <img
          src="https://aristoflorist.com/cdn/shop/files/Frame_1000002356_d10946a6-bbba-422a-a15c-3d383b87fcc8.svg?v=1714142136&width=200"
          alt="" />
        <h5>Gathering</h5>
        <p>Fresh Ornamental Cut Flowers Garland & Floral Jewellery.
          Fresh Ornamental Cut Flowers For Wedding Car & Wedding Room.
          Round Tables With Fresh Ornamental Cut Flowers.</p>
      </div>
      <div className='what1'>
        <img src="https://aristoflorist.com/cdn/shop/files/Frame_1000002357.svg?v=1714119020&width=200" alt="" />
        <h5>Planting</h5>
        <p>Traditional Fresh Ornamental Cut Flowers Expert.
          All Occasional Fresh Ornamental Cut Flowers.</p>
      </div>

    </div>
  </div>

  <div className="cus">
    <div>
      <h1 className="mb-1 pt-3 text-uppercase text-center">Customer Speaks</h1>
    </div>
    <img src="https://api.floraindia.com/upload/x37SGskG1O1748065644014.webp" alt="" />
    <img src="https://api.floraindia.com/upload/YmOkRGjg8A1748065644084.webp" alt="" />
    <img src="https://api.floraindia.com/upload/BbwdCZPv9a1748065642658.webp" alt="" />
    <img src="https://api.floraindia.com/upload/wZOPVamF571748065634501.webp" alt="" />
  </div>
</div>


);
};

export default Home;
import '../App.css';

const About = () => {
return (
<div>
  <h1 className="mb-1 mt-5 text-uppercase text-center">ABOUT US</h1>
  <div className="about col d-flex justify-content-center mb-5">
    <img src="https://imgcdn.floweraura.com/How-to-Choose-the-Best-Flower-Shop-Delivery-Service-Near-You--Blog-Cover-D.jpg" alt="" />
    <p>
      Each milestone, each relationship, every kind of bond calls for a unique celebration. A celebration of moments and
      emotions that are just blooming, even celebrating those that have already blossomed. Lorem ipsum dolor sit amet
      consectetur, adipisicing elit. Beatae sapiente, ipsa ipsum officia nihil itaque rem aliquam obcaecati tenetur sed
      numquam placeat magni adipisci at reprehenderit, exercitationem, repudiandae iure ad. Optio beatae quae,
      recusandae asperiores voluptatem mollitia maxime eos exercitationem unde repellendus dolores dignissimos assumenda
      explicabo possimus repellat non minima illum amet corrupti similique perferendis minus, omnis commodi? Tempora
      similique porro sunt laborum hic ad veniam sequi commodi nesciunt alias beatae amet iure magni repudiandae eius
      illum nemo necessitatibus facilis, aut quia dolore. Obcaecati cumque possimus cum incidunt aspernatur repellendus
      unde eligendi optio! 
    </p>
  </div>

  <div className="abimg">
    <div className="abimg1">
      <img src="https://b3709108.smushcdn.com/3709108/wp-content/uploads/2022/02/Floral-Shop-Insurance-Smiling-Florist-Arranging-a-Bouquet-at-a-Flower-Shop.jpg?lossy=2&strip=1&webp=1?lossy=2&strip=1&webp=1"  alt="" />
      <h1 className="text-uppercase" style={{marginTop:'1%',marginLeft:'50px'}}>vision</h1>
      <p>Be the most trusted gifting brand to celebrate the joy of giving.</p>
    </div>

    <div className="abimg2">
      <img src="https://i0.wp.com/floristsreview.com/wp-content/uploads/2024/10/65617.jpg?resize=1000%2C437&ssl=1" alt="" />
      <h1 className="text-uppercase" style={{marginTop:'1%',marginLeft:'50px'}}>mission</h1>
      <p>Wow every customer every time, through premium products, services, value for money driven by innovation,technology and people-first approach.</p>
    </div>
  </div>
 
</div>
)
}

export default About;
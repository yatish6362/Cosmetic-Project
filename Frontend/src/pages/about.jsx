import Footer from "../components/footer"
import Header from "../components/header"
import Teampeople from "../components/teampeople"

function About(){
    return(
      <section>
            <div className="row my-5">
                <div className="col-lg-6 my-5">
                    <img src="/images/ladyabout.jpg" alt="" className="p-4" style={{height:"100%",width:"100%"}}/>
                </div>
                <div className="col-lg-6 my-4 p-5">
                    <h1 className="mb-5">About Glowing</h1>
                    <p className="text-secondary mb-4">Complexion-perfecting natural foundation enriched with antioxidant-packed superfruits, vitamins, and other skin-nourishing nutrients. Creamy liquid formula sets with a pristine matte finish for soft, velvety smooth skin. Made using clean, non-toxic ingredients, our products are designed for everyone…</p>
               <p className="text-secondary">If I fell in love with a woman for an artistic reason, or from the point of view of my work, I think it would rob her of something. We live in an era of globalization and the era of the woman. Never in the history of the world have women <span className="fw-medium text-black"> been more in control of their destiny.</span></p>
              <div className="row mt-5 pe-3">
                <div className="col-lg-6">
                    <h4>Message</h4>
                    <p className="text-secondary">Send us a text & an ambassador will respond when available.</p>
               <p className="text-success-emphasis">1-814-251-9966</p>
                </div>
                <div className="col-lg-6">
                    <h4>Store hours</h4>
                    <p>Mon – Fri: <span className="text-secondary">08:30 – 20:00</span> </p>
                    <p>Sat & Sun: <span className="text-secondary"> 09:30 – 21:30 </span></p>
                </div>
              </div>
                </div>
            </div>
            <div className="row text-center my-5">
                <div className="col">
                <h1 className="mb-5">We strive to live with compassion, <br /> kindness and empathy</h1>
                <p className="text-secondary">A lot of so-called stretch denim pants out there are just glorified sweatpants – they get baggy and lose their shape. Not cool. <br /> Our tightly knitted fabric holds its form after repeated wear. Plus, Aldays dress up or down, no prob. So you can wear them all <br /> day. Get it?</p>
            </div>
            </div>
            <div className="row text-center mb-5 pb-5">
                <div className="col-lg-4 px-5">
                    <img src="/images/ablg.jpg" alt="" className="p-5" width={200} />
                    <h4 className="mb-3">Guaranteed PURE</h4>
                    <p className="text-secondary">All Grace formulations adhere to strict purity standards and will never contain harsh or toxic ingredients</p>
                </div>
                <div className="col-lg-4 px-5">
                    <img src="/images/ablg2.jpg" alt="" className="p-5" width={200} />
                    <h4 className="mb-3">Guaranteed PURE</h4>
                    <p className="text-secondary">All Grace formulations adhere to strict purity standards and will never contain harsh or toxic ingredients</p>
                </div>
                <div className="col-lg-4 px-5">
                    <img src="/images/ablg3.jpg" alt="" className="p-5" width={200} />
                    <h4 className="mb-3">Guaranteed PURE</h4>
                    <p className="text-secondary">All Grace formulations adhere to strict purity standards and will never contain harsh or toxic ingredients</p>
                </div>
                
            </div>
            <div className="row abimg text-center px-3 my-5 py-5">
                <div className="col-lg-6 ani-sum">
                    <img src="/images/disc.jpg" alt="" className="p-2" style={{width:"100%",height:"100%"}} />
                </div>
                <div className="col-lg-6 ani-sum">
                    <img src="/images/bdwash.jpg" alt="" className="p-2" style={{width:"100%",height:"100%"}}/>
                </div>
            </div>
            <div className="row text-center mb-5">
                <div className="col">
                    <h1 className="mb-4">We pride ourselves on have a <br /> team of highly skilled</h1>
                    <p className="text-secondary ">Not cool. Our tightly knitted fabric holds its form after repeated wear. Plus, Aldays dress up or down, no prob. So you <br /> can wear them all day. Get it?</p>
                </div>
            </div>
            <div className="row text-center px-5 teamset my-5">
            <Teampeople path="/images/team1.jpg"/>
             <Teampeople path="/images/team2.jpg"/>
              <Teampeople path="/images/team3.jpg"/>
               <Teampeople path="/images/team4.jpg"/>
            </div>
        
    
      </section>
    )
}

export default About
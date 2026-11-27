import Card from "./Card";

function Watches(){
    return(
        <>
         <h1>Watches</h1>
        <div className="cont">
          <Card name="Casio" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYM5TzPYRdtuyWz5A_DyNePtIBwULIf_mup44DcvJcgw&s" price="7000"/>
          <Card name="timex" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR4FfBi3oeYbV5499uuFTfmonjPTnVXi5ly-2-JWT8HQ&s=10" price="8000"/>
          <Card name="Titan" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkw4TQ2d3hyWr9rW6qYfejVIjoWDIuDNprmL06ObgFLQ&s=10" price="9000"/>
        </div>
        
       
        </>
    )
}

export default Watches;
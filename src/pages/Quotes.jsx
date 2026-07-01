import quotesBg from "../assets/quotes-bg.png";

function Quotes() {
  return (
    <section className="quotes-page">
      <div className="quotes-canvas">
        <img className="quotes-bg-img" src={quotesBg} alt="Today's Quote" />

        <h1 className="moving-quote-title">Today's Quote</h1>
      </div>
    </section>
  );
}

export default Quotes;
import homeBg from "../assets/home-bg.png";

function Home() {
  return (
    <section
      className="home-page"
      style={{ backgroundImage: `url(${homeBg})` }}
    ></section>
  );
}

export default Home;
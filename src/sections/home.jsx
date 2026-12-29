function Home() {
  return (
    <div id="homeCover">
      <div className="animationText">
        {[...'WELCOME'].map((letter, i) => (
          <span key={i} style={{ animationDelay: `${0.3 + Math.abs(i - 3) * 0.1}s` }}>{letter}</span>
        ))}
      </div>
    </div>
  );
}

export default Home;

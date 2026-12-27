import Demo from "./_ui/demo";
import Catalog from "./_ui/catalog";
import { Jump } from "./_ui/common";

export default function Home() {
  return (
    <>
      <section className="hero">
        <small className="badge">Interactive programming lessons</small>
        <h1>
          Don’t just read code.
          <br />
          <span>Watch it run.</span>
        </h1>
        <p>
          Learn Python, Go, Rust and Java in plain English. Change a number and
          see what happens.
        </p>
      </section>
      <Demo />
      <section className="band">
        <small>How it works</small>
        <h2>Five steps to learn a new idea.</h2>
        <div className="loop">
          {["Problem", "Predict", "Watch", "Change", "Fix"].map((label, i) => (
            <Jump
              key={label}
              to={
                "/learn/recursion/" +
                ["understand", "predict", "visualize", "practice", "fix"][i]
              }
            >
              <small>0{i + 1}</small>
              {label} ↗
            </Jump>
          ))}
        </div>
      </section>
      <Catalog compact />
    </>
  );
}

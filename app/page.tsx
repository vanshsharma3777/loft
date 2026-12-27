import Demo from "./_ui/demo";
import Catalog from "./_ui/catalog";
import { Jump } from "./_ui/common";

export default function Home() {
  return (
    <>
      <Demo>
        <section className="hero bg-red-500">
          <h1 className="">
            <strong ><span>L</span>earn. <span>O</span>bserve.</strong>{" "}
            <strong><span>F</span>eel. <span>T</span>ry.</strong>
          </h1>
          <p>
            At loft, you learn one idea and watch the code run line by line.
            Change a number to get a feel for how it works. Then try a challenge on your own.
          </p>
        </section>
      </Demo>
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

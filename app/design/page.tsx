import Image from "next/image";
import "./page.css";
// style={{ animationDelay: `${index * 0.12}s` }}

export default function Home() {
  return (
    <div className="Home animate-slide-in ">
      <div className="about">
        <p className="text-xl font-bold">About me</p>
        <img src="./Line 5.png" alt="line gradient" className="line" />
      </div>
      <div className="about-details">
        Creative and detail-oriented Graphic Designer with years of experience
        in digital design. Skilled in visual identity, layout design, and UI/UX
        design, with a strong understanding of typography and color theory.
        Proficient in Canva, Adobe XD, and Figma, and able to turn designs into
        functional web interfaces using HTML, CSS, and React. Committed to
        producing user-focused, brand-consistent visuals that meet project goals
        and deadlines.
      </div>

      <h2>What I do!</h2>
      <div className="what-i-do">
        <div className="what-one">
          <div className="what-one-intro">
            <Image
              aria-label="code"
              width={30}
              height={30}
              src="./Vector (3).svg"
              alt=""
            />

            <p className="font-semibold text-lg">Graphic Design</p>
          </div>
          <p>
            I'm most captivated by the power of visual storytelling. I love
            turning ideas into clear, memorable designs through strong
            typography, color, and layout. I'm always eager to take on new
            projects in branding, visual identity, and digital design that
            communicate a message and leave a lasting impression.
          </p>
        </div>

        <div className="what-two">
          <div className="what-one-intro">
            <Image
              aria-label="mobile"
              width={30}
              height={30}
              src="./Vector (3).svg"
              alt=""
            />

            <p className="text-lg font-semibold">Brand Management</p>
          </div>
          <p>
            I have a strong interest in brand management, particularly in
            building and maintaining consistent brand identities across digital
            and print platforms. I enjoy developing brand guidelines, logos, and
            visual systems that help businesses stand out, connect with their
            audience, and stay recognizable at every touchpoint.
          </p>
        </div>
      </div>
    </div>
  );
}

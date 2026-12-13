export const metadata = {
  title: "About Me | Julia Hu Yoga",
};

export default function About() {
  return (
    <article className="max-w-2xl mx-auto px-5 md:px-8 pt-12 md:pt-20 pb-20 md:pb-28">
      {/* Photo above heading */}
      <img
        src="/yoga2.jpg"
        alt="Julia in sphinx pose outdoors on a wooden deck"
        className="w-full h-[38vh] md:h-[46vh] object-cover object-[center_10%] mb-10 md:mb-16"
      />

      <h1 className="font-serif text-4xl md:text-5xl font-light text-[#1A1530] mb-8 md:mb-12">
        About me
      </h1>

      <div className="space-y-7 text-[#1A1530]/75 leading-relaxed text-lg mb-20">
        <p>
          I received my RYT-200 at Lotusland Yoga in San Francisco in 2025
          and subsequently completed a teaching apprenticeship there with
          Jasmine Tarkeshi. I currently teach at{" "}
          <a
            href="https://www.arise.yoga/sanfrancisco"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#5B4B8A] border-b border-[#9B8EC4] pb-0.5 hover:text-[#1A1530] hover:border-[#1A1530] transition-colors"
          >
            Arise Yoga
          </a>{" "}
          in Pacific Heights.
        </p>
        <p>
          I came to yoga in 2018 and found myself drawn to the movement
          practice and its spiritual nature unlike anything else I&apos;d
          experienced before.
        </p>
        <p>
          My hope is that students leave class with something useful, such as a felt
          sense of balance in their own body or a question worth sitting with.
        </p>
      </div>

    </article>
  );
}

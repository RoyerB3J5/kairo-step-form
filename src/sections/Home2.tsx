import Carousel from "../components/Carousel/Carousel";

export default function Home2({ onSubmit }: { onSubmit?: () => void }) {
  const projects = [
    {
      title: "Monument Signs",
      image: "monument.webp",
    },
    {
      title: "Wall Graphics",
      image: "wall.webp",
    },
    {
      title: "Lobby Signs",
      image: "lobby.webp",
    },
    {
      title: "Window Graphics",
      image: "window.webp",
    },
    {
      title: "Channel Letters",
      image: "channel.webp",
    },
    {
      title: "Promotional",
      image: "promotional_1.webp",
    },
  ];
  return (
    <section className="bg-primary-dark px-4 pt-11 flex flex-col justify-center items-center gap-6 text-white w-full">
      <p className="text-[30px] font-bold">This is Our Projects</p>
      <Carousel>
        {projects.map((project) => (
          <section
            className="w-full h-full flex items-center justify-center relative flex-col gap-5 p-3 rounded-[10px] shadow-md shadow-secondary"
            key={project.title}
            onClick={() => onSubmit?.()}
          >
            <div className="overflow-hidden w-full h-full rounded-[10px]">
              <img
                src={`/${project.image}`}
                alt={project.title}
                width={1024}
                height={1024}
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
                draggable={false}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="text-[20px] font-bold">{project.title}</p>
          </section>
        ))}
      </Carousel>
      <div className=" mt-10 overflow-hidden w-full h-[250px] ">
        <img
          src={`/process.webp`}
          alt={"Process Kairo Signs"}
          width={1352}
          height={1917}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "contain",
          }}
          draggable={false}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}

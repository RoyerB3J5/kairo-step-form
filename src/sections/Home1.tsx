export default function Home1({ onSubmit }: { onSubmit?: () => void }) {
  const services = [
    {
      title: "Building",
      image: "building.webp",
    },
    {
      title: "Outdoor",
      image: "outdoor.webp",
    },
    {
      title: "Indoor",
      image: "indoor.webp",
    },
    {
      title: "Promotional",
      image: "promotional.webp",
    },
    {
      title: "Branding",
      image: "branding.webp",
    },

    {
      title: "3D Design",
      image: "tredesign.webp",
    },
  ];
  return (
    <div className="px-4 flex flex-col justify-center items-center gap-4 py-11 ">
      <h2 className="text-[23px] leading-[32px] font-bold text-center">
        Design your perfect shower and get a free price quote!
      </h2>
      <p className="text-[16px] leading-[24px]">
        First, choose your project type:
      </p>
      <div className="flex flex-col justify-center items-center gap-5 w-full">
        {services.map((service) => (
          <div
            className="flex justify-start items-center gap-5 w-full rounded-[15px] p-2 cursor-pointer shadow-box"
            key={service.title}
            onClick={() => onSubmit?.()}
          >
            <div className="overflow-hidden w-auto h-[48px] rounded-tl-[8px] rounded-bl-[8px]">
              <img
                src={`/${service.image}`}
                alt={service.title}
                width={4267}
                height={2760}
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="text-[18px] leading-[24px] font-bold">
              {service.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
